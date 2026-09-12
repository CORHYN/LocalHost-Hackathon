from datetime import datetime, timezone

from fastapi import APIRouter, Depends, status
from motor.motor_asyncio import AsyncIOMotorDatabase

from src.deps import get_current_patient, get_db
from src.messages import schemas

router = APIRouter(tags=["messages"])


def _to_out(doc: dict) -> dict:
    return {
        "id": str(doc["_id"]),
        "patient_id": doc["patient_id"],
        "sender": doc["sender"],
        "text": doc["text"],
        "created_at": doc["created_at"],
    }


async def _create_message(db: AsyncIOMotorDatabase, patient_id: str, sender: str, text: str) -> dict:
    doc = {
        "patient_id": patient_id,
        "sender": sender,
        "text": text,
        "created_at": datetime.now(timezone.utc).isoformat(),
    }
    result = await db.messages.insert_one(doc)
    doc["_id"] = result.inserted_id
    return doc


@router.post(
    "/patients/me/messages", response_model=schemas.MessageOut, status_code=status.HTTP_201_CREATED
)
async def send_my_message(
    payload: schemas.MessageCreate,
    patient: dict = Depends(get_current_patient),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    doc = await _create_message(db, str(patient["_id"]), "patient", payload.text)
    return _to_out(doc)


@router.get("/patients/me/messages", response_model=list[schemas.MessageOut])
async def list_my_messages(
    patient: dict = Depends(get_current_patient),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    cursor = db.messages.find({"patient_id": str(patient["_id"])}).sort("created_at", 1)
    docs = await cursor.to_list(length=None)
    return [_to_out(d) for d in docs]


@router.post(
    "/patients/{patient_id}/messages",
    response_model=schemas.MessageOut,
    status_code=status.HTTP_201_CREATED,
)
async def send_clinic_message(
    patient_id: str,
    payload: schemas.MessageCreate,
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    """Open for now — clinic auth isn't implemented server-side yet."""
    doc = await _create_message(db, patient_id, "clinic", payload.text)
    return _to_out(doc)


@router.get("/patients/{patient_id}/messages", response_model=list[schemas.MessageOut])
async def list_patient_messages(patient_id: str, db: AsyncIOMotorDatabase = Depends(get_db)):
    cursor = db.messages.find({"patient_id": patient_id}).sort("created_at", 1)
    docs = await cursor.to_list(length=None)
    return [_to_out(d) for d in docs]
