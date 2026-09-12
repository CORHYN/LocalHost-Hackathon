export type AdherenceStatus = "on-time" | "overdue" | "missed"

export type Patient = {
  id: string
  name: string
  condition: string
  lastSubmission: string
  status: AdherenceStatus
  score: number
}

export const mockPatients: Patient[] = [
  {
    id: "p1",
    name: "Alex Turner",
    condition: "ACL Rehab - Right Knee",
    lastSubmission: "2026-09-11",
    status: "on-time",
    score: 9,
  },
  {
    id: "p2",
    name: "Maria Gomez",
    condition: "Rotator Cuff Recovery",
    lastSubmission: "2026-09-10",
    status: "on-time",
    score: 8,
  },
  {
    id: "p3",
    name: "James Chen",
    condition: "Lower Back Pain",
    lastSubmission: "2026-09-05",
    status: "overdue",
    score: 5,
  },
  {
    id: "p4",
    name: "Priya Patel",
    condition: "Post-Op Hip Replacement",
    lastSubmission: "2026-08-29",
    status: "missed",
    score: 3,
  },
  {
    id: "p5",
    name: "Daniel Okafor",
    condition: "Ankle Sprain Recovery",
    lastSubmission: "2026-09-11",
    status: "on-time",
    score: 10,
  },
  {
    id: "p6",
    name: "Sophie Laurent",
    condition: "Tennis Elbow",
    lastSubmission: "2026-09-08",
    status: "overdue",
    score: 6,
  },
]

export const statusLabel: Record<AdherenceStatus, string> = {
  "on-time": "On Time",
  overdue: "Overdue",
  missed: "Missed",
}
