from bson import ObjectId
from bson.errors import InvalidId
from motor.motor_asyncio import AsyncIOMotorDatabase

from src.config import settings


def compute_health_status(metrics: list[dict]) -> str:
    if not metrics:
        return "Needs Attention"
    met = sum(1 for m in metrics if m.get("met"))
    ratio = met / len(metrics)
    if ratio >= 0.75:
        return "On Track"
    if ratio >= 0.5:
        return "Needs Attention"
    return "At Risk"


async def find_patient_by_id(db: AsyncIOMotorDatabase, patient_id: str) -> dict | None:
    try:
        object_id = ObjectId(patient_id)
    except InvalidId:
        return None
    return await db.patients.find_one({"_id": object_id})


async def get_patient_submissions(db: AsyncIOMotorDatabase, patient_id: str) -> list[dict]:
    cursor = db.submissions.find({"patient_id": patient_id}).sort("date", -1)
    return await cursor.to_list(length=None)


async def build_patient_summary(db: AsyncIOMotorDatabase, patient: dict) -> dict:
    submissions = await get_patient_submissions(db, str(patient["_id"]))
    all_metrics = [m for s in submissions for m in s.get("metrics", [])]
    return {
        "id": str(patient["_id"]),
        "name": patient["name"],
        "condition": patient["condition"],
        "last_submission": submissions[0]["date"] if submissions else None,
        "status": patient.get("adherence_status", "on-time"),
        "score": patient.get("score", 0),
        "health_status": compute_health_status(all_metrics),
    }


async def build_patient_dashboard(db: AsyncIOMotorDatabase, patient: dict) -> dict:
    submissions = await get_patient_submissions(db, str(patient["_id"]))
    all_metrics = [m for s in submissions for m in s.get("metrics", [])]

    latest_feedback = None
    feedback_submissions = [s for s in submissions if s.get("clinic_feedback")]
    if feedback_submissions:
        fb = feedback_submissions[0]
        latest_feedback = {
            "id": str(fb["_id"]),
            "date": fb["date"],
            "clinician": settings.clinician_name,
            "exercise": fb["exercise"],
            "message": fb["clinic_feedback"],
        }

    return {
        "total_submissions": len(submissions),
        "adherence_status": patient.get("adherence_status", "on-time"),
        "score": patient.get("score", 0),
        "health_status": compute_health_status(all_metrics),
        "latest_feedback": latest_feedback,
        "todays_exercises": patient.get("exercises", []),
    }
