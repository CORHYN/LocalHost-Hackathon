from typing import Literal

from src.schemas import CamelModel


class MessageCreate(CamelModel):
    text: str


class MessageOut(CamelModel):
    id: str
    patient_id: str
    sender: Literal["patient", "clinic"]
    text: str
    created_at: str
