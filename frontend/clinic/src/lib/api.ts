export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000"

export type AdherenceStatus = "on-time" | "overdue" | "missed"
export type HealthStatus = "On Track" | "Needs Attention" | "At Risk"

export const statusLabel: Record<AdherenceStatus, string> = {
  "on-time": "On Time",
  overdue: "Overdue",
  missed: "Missed",
}

export type PatientSummary = {
  id: string
  name: string
  condition: string
  lastSubmission: string | null
  status: AdherenceStatus
  score: number
  healthStatus: HealthStatus
}

export type ClinicDashboard = {
  totalPatients: number
  onTime: number
  atRisk: number
  avgScore: number
  patients: PatientSummary[]
}

export type SubmissionMetric = {
  name: string
  value: string
  target: string
  met: boolean
}

export type Submission = {
  id: string
  patientId: string
  date: string
  exercise: string
  metrics: SubmissionMetric[]
  score: number
  videoUrl: string
  patientNote: string | null
  clinicFeedback: string | null
}

export type Message = {
  id: string
  patientId: string
  sender: "patient" | "clinic"
  text: string
  createdAt: string
}

export type ExerciseInput = {
  name: string
  targetSets: number
  targetReps: number
  instructions: string
}

export type CreatePatientPayload = {
  name: string
  email: string
  condition: string
  exercises: ExerciseInput[]
}

export type CreatePatientResponse = {
  id: string
  name: string
  email: string
  condition: string
  clinicName: string
  temporaryPassword: string
}

async function handle<T>(res: Response, fallbackError: string): Promise<T> {
  if (!res.ok) {
    const body = await res.json().catch(() => null)
    throw new Error(body?.detail ?? fallbackError)
  }
  return res.json()
}

export async function fetchDashboard(): Promise<ClinicDashboard> {
  const res = await fetch(`${API_URL}/dashboard`, { cache: "no-store" })
  return handle(res, "Failed to load dashboard")
}

export async function fetchPatients(): Promise<PatientSummary[]> {
  const res = await fetch(`${API_URL}/patients`, { cache: "no-store" })
  return handle(res, "Failed to load patients")
}

export async function fetchPatient(id: string): Promise<PatientSummary | null> {
  const res = await fetch(`${API_URL}/patients/${id}`, { cache: "no-store" })
  if (res.status === 404) return null
  return handle(res, "Failed to load patient")
}

export async function fetchPatientSubmissions(id: string): Promise<Submission[]> {
  const res = await fetch(`${API_URL}/patients/${id}/submissions`, { cache: "no-store" })
  return handle(res, "Failed to load submissions")
}

export async function createPatient(
  payload: CreatePatientPayload
): Promise<CreatePatientResponse> {
  const res = await fetch(`${API_URL}/patients`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  })
  return handle(res, "Failed to create patient")
}

export async function updateSubmissionFeedback(
  submissionId: string,
  feedback: string
): Promise<Submission> {
  const res = await fetch(`${API_URL}/submissions/${submissionId}/feedback`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ feedback }),
  })
  return handle(res, "Failed to send feedback")
}

export async function fetchPatientMessages(patientId: string): Promise<Message[]> {
  const res = await fetch(`${API_URL}/patients/${patientId}/messages`, {
    cache: "no-store",
  })
  return handle(res, "Failed to load messages")
}

export async function sendPatientMessage(
  patientId: string,
  text: string
): Promise<Message> {
  const res = await fetch(`${API_URL}/patients/${patientId}/messages`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  })
  return handle(res, "Failed to send message")
}
