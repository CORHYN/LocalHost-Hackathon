from bson import ObjectId
from bson.errors import InvalidId
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from motor.motor_asyncio import AsyncIOMotorDatabase

from src.database import get_database
from src.security import decode_access_token

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")


def get_db() -> AsyncIOMotorDatabase:
    return get_database()


async def get_current_patient(
    token: str = Depends(oauth2_scheme),
    db: AsyncIOMotorDatabase = Depends(get_db),
) -> dict:
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials — please log in again",
        headers={"WWW-Authenticate": "Bearer"},
    )

    patient_id = decode_access_token(token)
    if patient_id is None:
        raise credentials_exception

    try:
        object_id = ObjectId(patient_id)
    except InvalidId:
        raise credentials_exception

    patient = await db.patients.find_one({"_id": object_id})
    if patient is None:
        raise credentials_exception

    return patient
