from src.schemas import CamelModel


class MetricOut(CamelModel):
    name: str
    value: str
    target: str
    met: bool


class SubmissionOut(CamelModel):
    id: str
    patient_id: str
    date: str
    exercise: str
    metrics: list[MetricOut]
    score: int
    video_url: str
    patient_note: str | None = None
    clinic_feedback: str | None = None


class FeedbackEntryOut(CamelModel):
    id: str
    date: str
    clinician: str
    exercise: str
    message: str


class FeedbackUpdate(CamelModel):
    feedback: str
