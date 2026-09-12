from pydantic import EmailStr

from src.schemas import CamelModel


class ExerciseIn(CamelModel):
    name: str
    target_sets: int
    target_reps: int
    instructions: str


class ExerciseOut(ExerciseIn):
    id: str


class PatientCreate(CamelModel):
    name: str
    email: EmailStr
    condition: str
    exercises: list[ExerciseIn] = []


class PatientCreateResponse(CamelModel):
    id: str
    name: str
    email: EmailStr
    condition: str
    clinic_name: str
    temporary_password: str


class PatientSummary(CamelModel):
    id: str
    name: str
    condition: str
    last_submission: str | None
    status: str
    score: int
    health_status: str


class PatientMe(CamelModel):
    id: str
    name: str
    email: EmailStr
    condition: str
    clinic_name: str


class FeedbackOut(CamelModel):
    id: str
    date: str
    clinician: str
    exercise: str
    message: str


class PatientDashboard(CamelModel):
    total_submissions: int
    adherence_status: str
    score: int
    health_status: str
    latest_feedback: FeedbackOut | None
    todays_exercises: list[ExerciseOut]
