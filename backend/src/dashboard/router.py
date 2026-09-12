from fastapi import APIRouter, Depends
from motor.motor_asyncio import AsyncIOMotorDatabase

from src.dashboard import schemas
from src.deps import get_db
from src.patients import service as patients_service

router = APIRouter(tags=["dashboard"])


@router.get("/dashboard", response_model=schemas.ClinicDashboard)
async def get_clinic_dashboard(db: AsyncIOMotorDatabase = Depends(get_db)):
    """Open for now — clinic auth isn't implemented server-side yet."""
    patients = await db.patients.find().to_list(length=None)
    summaries = [await patients_service.build_patient_summary(db, p) for p in patients]

    total = len(summaries)
    on_time = sum(1 for s in summaries if s["status"] == "on-time")
    at_risk = total - on_time
    avg_score = round(sum(s["score"] for s in summaries) / total, 1) if total else 0.0

    return {
        "total_patients": total,
        "on_time": on_time,
        "at_risk": at_risk,
        "avg_score": avg_score,
        "patients": summaries,
    }
