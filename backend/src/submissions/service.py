from bson import ObjectId
from bson.errors import InvalidId
from motor.motor_asyncio import AsyncIOMotorDatabase


async def find_submission_by_id(
    db: AsyncIOMotorDatabase, submission_id: str
) -> dict | None:
    try:
        object_id = ObjectId(submission_id)
    except InvalidId:
        return None
    return await db.submissions.find_one({"_id": object_id})


def to_out(doc: dict) -> dict:
    submission_id = str(doc["_id"])
    return {
        "id": submission_id,
        "patient_id": doc["patient_id"],
        "date": doc["date"],
        "exercise": doc["exercise"],
        "metrics": doc.get("metrics", []),
        "video_url": f"/submissions/{submission_id}/video",
        "patient_note": doc.get("patient_note"),
        "clinic_feedback": doc.get("clinic_feedback"),
    }
