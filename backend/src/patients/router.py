from fastapi import APIRouter, Depends, HTTPException, status
from motor.motor_asyncio import AsyncIOMotorDatabase

from src.config import settings
from src.deps import get_current_patient, get_db
from src.patients import schemas, service
from src.security import generate_password, hash_password

router = APIRouter(prefix="/patients", tags=["patients"])


@router.post(
    "", response_model=schemas.PatientCreateResponse, status_code=status.HTTP_201_CREATED
)
async def create_patient(
    payload: schemas.PatientCreate, db: AsyncIOMotorDatabase = Depends(get_db)
):
    existing = await db.patients.find_one({"email": payload.email})
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="A patient with this email already exists",
        )

    password = generate_password()
    exercises = [
        {"id": f"ex{i}", **exercise.model_dump()}
        for i, exercise in enumerate(payload.exercises)
    ]

    doc = {
        "name": payload.name,
        "email": payload.email,
        "condition": payload.condition,
        "clinic_name": settings.clinic_name,
        "hashed_password": hash_password(password),
        "adherence_status": "on-time",
        "score": 0,
        "exercises": exercises,
    }
    result = await db.patients.insert_one(doc)

    return {
        "id": str(result.inserted_id),
        "name": payload.name,
        "email": payload.email,
        "condition": payload.condition,
        "clinic_name": settings.clinic_name,
        "temporary_password": password,
    }


@router.get("", response_model=list[schemas.PatientSummary])
async def list_patients(db: AsyncIOMotorDatabase = Depends(get_db)):
    patients = await db.patients.find().to_list(length=None)
    return [await service.build_patient_summary(db, p) for p in patients]


@router.get("/me", response_model=schemas.PatientMe)
async def get_me(patient: dict = Depends(get_current_patient)):
    return {
        "id": str(patient["_id"]),
        "name": patient["name"],
        "email": patient["email"],
        "condition": patient["condition"],
        "clinic_name": patient.get("clinic_name", settings.clinic_name),
    }


@router.get("/me/dashboard", response_model=schemas.PatientDashboard)
async def get_my_dashboard(
    patient: dict = Depends(get_current_patient),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    return await service.build_patient_dashboard(db, patient)


@router.get("/{patient_id}", response_model=schemas.PatientSummary)
async def get_patient(patient_id: str, db: AsyncIOMotorDatabase = Depends(get_db)):
    patient = await service.find_patient_by_id(db, patient_id)
    if not patient:
        raise HTTPException(status_code=404, detail="Patient not found")
    return await service.build_patient_summary(db, patient)
