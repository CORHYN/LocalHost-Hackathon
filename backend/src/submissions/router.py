import os
import uuid
from datetime import datetime, timezone

from fastapi import (
    APIRouter,
    BackgroundTasks,
    Depends,
    File,
    Form,
    HTTPException,
    UploadFile,
    status,
)
from fastapi.responses import FileResponse
from motor.motor_asyncio import AsyncIOMotorDatabase

from src.config import settings
from src.deps import get_current_patient, get_db
from src.submissions import schemas, service

router = APIRouter(tags=["submissions"])


@router.post(
    "/submissions", response_model=schemas.SubmissionOut, status_code=status.HTTP_201_CREATED
)
async def create_submission(
    background_tasks: BackgroundTasks,
    exercise: str = Form(...),
    note: str | None = Form(None),
    video: UploadFile = File(...),
    patient: dict = Depends(get_current_patient),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    """Stores the uploaded video to disk and records the submission.
    No video analysis yet — a random demo score stands in for it until
    that's built, driving the low-score auto-followup and the patient's
    perfect-score celebration."""
    patient_id = str(patient["_id"])
    ext = os.path.splitext(video.filename or "")[1] or ".mp4"
    patient_dir = os.path.join(settings.upload_dir, patient_id)
    os.makedirs(patient_dir, exist_ok=True)
    file_path = os.path.join(patient_dir, f"{uuid.uuid4().hex}{ext}")

    with open(file_path, "wb") as out_file:
        while chunk := await video.read(1024 * 1024):
            out_file.write(chunk)

    score = service.generate_demo_score()
    doc = {
        "patient_id": patient_id,
        "date": datetime.now(timezone.utc).strftime("%Y-%m-%d"),
        "exercise": exercise,
        "metrics": [],
        "score": score,
        "video_path": file_path,
        "patient_note": note,
        "clinic_feedback": None,
    }
    result = await db.submissions.insert_one(doc)
    doc["_id"] = result.inserted_id

    await service.recompute_patient_score(db, patient_id)

    if score < service.LOW_SCORE_THRESHOLD:
        background_tasks.add_task(service.send_low_score_followup, str(result.inserted_id))

    return service.to_out(doc)


@router.get("/patients/me/submissions", response_model=list[schemas.SubmissionOut])
async def list_my_submissions(
    patient: dict = Depends(get_current_patient),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    cursor = db.submissions.find({"patient_id": str(patient["_id"])}).sort("date", -1)
    docs = await cursor.to_list(length=None)
    return [service.to_out(d) for d in docs]


@router.get("/patients/me/feedback", response_model=list[schemas.FeedbackEntryOut])
async def list_my_feedback(
    patient: dict = Depends(get_current_patient),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    cursor = db.submissions.find(
        {"patient_id": str(patient["_id"]), "clinic_feedback": {"$ne": None}}
    ).sort("date", -1)
    docs = await cursor.to_list(length=None)
    return [
        {
            "id": str(d["_id"]),
            "date": d["date"],
            "clinician": settings.clinician_name,
            "exercise": d["exercise"],
            "message": d["clinic_feedback"],
        }
        for d in docs
    ]


@router.get("/patients/{patient_id}/submissions", response_model=list[schemas.SubmissionOut])
async def list_patient_submissions(
    patient_id: str, db: AsyncIOMotorDatabase = Depends(get_db)
):
    cursor = db.submissions.find({"patient_id": patient_id}).sort("date", -1)
    docs = await cursor.to_list(length=None)
    return [service.to_out(d) for d in docs]


@router.get("/submissions/{submission_id}", response_model=schemas.SubmissionOut)
async def get_submission(submission_id: str, db: AsyncIOMotorDatabase = Depends(get_db)):
    doc = await service.find_submission_by_id(db, submission_id)
    if not doc:
        raise HTTPException(status_code=404, detail="Submission not found")
    return service.to_out(doc)


@router.get("/submissions/{submission_id}/video")
async def get_submission_video(
    submission_id: str, db: AsyncIOMotorDatabase = Depends(get_db)
):
    doc = await service.find_submission_by_id(db, submission_id)
    if not doc or not os.path.exists(doc.get("video_path", "")):
        raise HTTPException(status_code=404, detail="Video not found")
    return FileResponse(doc["video_path"])


@router.patch("/submissions/{submission_id}/feedback", response_model=schemas.SubmissionOut)
async def update_feedback(
    submission_id: str,
    payload: schemas.FeedbackUpdate,
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    """Open for now — clinic auth isn't implemented server-side yet."""
    doc = await service.find_submission_by_id(db, submission_id)
    if not doc:
        raise HTTPException(status_code=404, detail="Submission not found")
    await db.submissions.update_one(
        {"_id": doc["_id"]}, {"$set": {"clinic_feedback": payload.feedback}}
    )
    doc["clinic_feedback"] = payload.feedback
    return service.to_out(doc)
