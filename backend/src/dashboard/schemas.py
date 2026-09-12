from src.patients.schemas import PatientSummary
from src.schemas import CamelModel


class ClinicDashboard(CamelModel):
    total_patients: int
    on_time: int
    at_risk: int
    avg_score: float
    patients: list[PatientSummary]
