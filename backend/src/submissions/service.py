import asyncio
import random

from bson import ObjectId
from bson.errors import InvalidId
from motor.motor_asyncio import AsyncIOMotorDatabase

from src.database import get_database

LOW_SCORE_THRESHOLD = 4
PERFECT_SCORE = 10

# Stand-in for real video analysis (not built yet) — a random demo score per
# submission, used to drive the low-score auto-followup and the patient's
# "perfect score" celebration until real metrics exist.
LOW_SCORE_FOLLOWUP_MESSAGE = (
    "We noticed this session scored lower than expected. Let's slow down and "
    "focus on control over speed next time — we'll go over your form "
    "together at your next check-in."
)


async def find_submission_by_id(
    db: AsyncIOMotorDatabase, submission_id: str
) -> dict | None:
    try:
        object_id = ObjectId(submission_id)
    except InvalidId:
        return None
    return await db.submissions.find_one({"_id": object_id})


def generate_demo_score() -> int:
    return random.randint(1, 10)


async def recompute_patient_score(db: AsyncIOMotorDatabase, patient_id: str) -> None:
    cursor = db.submissions.find({"patient_id": patient_id}, {"score": 1})
    scores = [doc["score"] async for doc in cursor if "score" in doc]
    if not scores:
        return
    avg_score = round(sum(scores) / len(scores))
    await db.patients.update_one(
        {"_id": ObjectId(patient_id)}, {"$set": {"score": avg_score}}
    )


async def send_low_score_followup(submission_id: str) -> None:
    """Runs ~1 minute after a low-scoring submission, as a stand-in for a
    clinician reviewing and responding — demo only, no real review happens."""
    await asyncio.sleep(60)
    db = get_database()
    try:
        object_id = ObjectId(submission_id)
    except InvalidId:
        return
    doc = await db.submissions.find_one({"_id": object_id})
    if not doc or doc.get("clinic_feedback"):
        return  # don't clobber real feedback if a clinician already replied
    await db.submissions.update_one(
        {"_id": object_id}, {"$set": {"clinic_feedback": LOW_SCORE_FOLLOWUP_MESSAGE}}
    )


def to_out(doc: dict) -> dict:
    submission_id = str(doc["_id"])
    return {
        "id": submission_id,
        "patient_id": doc["patient_id"],
        "date": doc["date"],
        "exercise": doc["exercise"],
        "metrics": doc.get("metrics", []),
        "score": doc.get("score", 0),
        "video_url": f"/submissions/{submission_id}/video",
        "patient_note": doc.get("patient_note"),
        "clinic_feedback": doc.get("clinic_feedback"),
    }
