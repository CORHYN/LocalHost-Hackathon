export const currentPatient = {
  name: "Alex Turner",
  condition: "ACL Rehab - Right Knee",
  clinicName: "Riverside Physiotherapy",
}

export type AdherenceStatus = "on-time" | "overdue" | "missed"
export type HealthStatus = "On Track" | "Needs Attention" | "At Risk"

export const myMetrics: {
  totalSubmissions: number
  adherenceStatus: AdherenceStatus
  score: number
  healthStatus: HealthStatus
} = {
  totalSubmissions: 3,
  adherenceStatus: "on-time",
  score: 9,
  healthStatus: "On Track",
}

export const statusLabel: Record<AdherenceStatus, string> = {
  "on-time": "On Time",
  overdue: "Overdue",
  missed: "Missed",
}

export type FeedbackEntry = {
  id: string
  date: string
  clinician: string
  exercise: string
  message: string
}

export const feedbackHistory: FeedbackEntry[] = [
  {
    id: "f1",
    date: "2026-09-11",
    clinician: "Dr. Elena Martins",
    exercise: "Seated Knee Extension",
    message:
      "Great progress on your knee extension — range of motion is improving steadily. Keep icing after each session and try to hold full extension a beat longer next time.",
  },
  {
    id: "f2",
    date: "2026-09-08",
    clinician: "Dr. Elena Martins",
    exercise: "Seated Knee Extension",
    message:
      "Good effort — let's ice for 10 min after each session this week and retest ROM Friday.",
  },
  {
    id: "f3",
    date: "2026-09-04",
    clinician: "Dr. Elena Martins",
    exercise: "Standing Wall Squat",
    message: "Nice consistency on the squat hold — keep it up.",
  },
]

export const latestFeedback = feedbackHistory[0]

export type TodayExercise = {
  id: string
  name: string
  targetSets: number
  targetReps: number
  instructions: string
}

export const todaysExercises: TodayExercise[] = [
  {
    id: "ex1",
    name: "Seated Knee Extension",
    targetSets: 3,
    targetReps: 12,
    instructions:
      "Sit tall, slowly extend the knee until straight, hold for 2 seconds, then lower with control.",
  },
  {
    id: "ex2",
    name: "Standing Wall Squat",
    targetSets: 3,
    targetReps: 15,
    instructions:
      "Back against the wall, slide down to a comfortable squat, hold briefly, then rise.",
  },
  {
    id: "ex3",
    name: "Ankle Pumps",
    targetSets: 2,
    targetReps: 20,
    instructions:
      "Point and flex the foot slowly and steadily to maintain circulation and ankle mobility.",
  },
]

export function getExercise(id: string): TodayExercise | undefined {
  return todaysExercises.find((e) => e.id === id)
}
