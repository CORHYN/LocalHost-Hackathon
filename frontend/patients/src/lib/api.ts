export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000"

export type AdherenceStatus = "on-time" | "overdue" | "missed"
export type HealthStatus = "On Track" | "Needs Attention" | "At Risk"

export const statusLabel: Record<AdherenceStatus, string> = {
  "on-time": "On Time",
  overdue: "Overdue",
  missed: "Missed",
}

export class UnauthorizedError extends Error {}

export type LoginResponse = {
  accessToken: string
  tokenType: string
  expiresInMinutes: number
}

export type PatientMe = {
  id: string
  name: string
  email: string
  condition: string
  clinicName: string
}

export type ExerciseOut = {
  id: string
  name: string
  targetSets: number
  targetReps: number
  instructions: string
}

export type FeedbackEntry = {
  id: string
  date: string
  clinician: string
  exercise: string
  message: string
}

export type PatientDashboard = {
  totalSubmissions: number
  adherenceStatus: AdherenceStatus
  score: number
  healthStatus: HealthStatus
  latestFeedback: FeedbackEntry | null
  todaysExercises: ExerciseOut[]
}

export type Submission = {
  id: string
  patientId: string
  date: string
  exercise: string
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

async function handle<T>(res: Response, fallbackError: string): Promise<T> {
  if (res.status === 401) {
    throw new UnauthorizedError("Session expired")
  }
  if (!res.ok) {
    const body = await res.json().catch(() => null)
    throw new Error(body?.detail ?? fallbackError)
  }
  return res.json()
}

function authHeaders(token: string): HeadersInit {
  return { Authorization: `Bearer ${token}` }
}

export async function login(email: string, password: string): Promise<LoginResponse> {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  })
  return handle(res, "Invalid email or password")
}

export async function fetchMe(token: string): Promise<PatientMe> {
  const res = await fetch(`${API_URL}/patients/me`, {
    headers: authHeaders(token),
    cache: "no-store",
  })
  return handle(res, "Failed to load profile")
}

export async function fetchMyDashboard(token: string): Promise<PatientDashboard> {
  const res = await fetch(`${API_URL}/patients/me/dashboard`, {
    headers: authHeaders(token),
    cache: "no-store",
  })
  return handle(res, "Failed to load dashboard")
}

export async function fetchMyFeedback(token: string): Promise<FeedbackEntry[]> {
  const res = await fetch(`${API_URL}/patients/me/feedback`, {
    headers: authHeaders(token),
    cache: "no-store",
  })
  return handle(res, "Failed to load feedback")
}

export async function submitExercise(
  token: string,
  exerciseName: string,
  note: string,
  video: File
): Promise<Submission> {
  const form = new FormData()
  form.append("exercise", exerciseName)
  if (note) form.append("note", note)
  form.append("video", video)

  const res = await fetch(`${API_URL}/submissions`, {
    method: "POST",
    headers: authHeaders(token),
    body: form,
  })
  return handle(res, "Failed to submit exercise")
}

export async function fetchMyMessages(token: string): Promise<Message[]> {
  const res = await fetch(`${API_URL}/patients/me/messages`, {
    headers: authHeaders(token),
    cache: "no-store",
  })
  return handle(res, "Failed to load messages")
}

export async function sendMyMessage(token: string, text: string): Promise<Message> {
  const res = await fetch(`${API_URL}/patients/me/messages`, {
    method: "POST",
    headers: { ...authHeaders(token), "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  })
  return handle(res, "Failed to send message")
}
