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
  videoUrl: string
  patientNote?: string
  clinicFeedback?: string
}

// Placeholder clip standing in for the patient's uploaded session video until
// real video storage/upload is wired up to the backend.
const SAMPLE_VIDEO_URL =
  "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"

export const mockSubmissions: Submission[] = [
  // Alex Turner (p1) — ACL Rehab, on track
  {
    id: "s1",
    patientId: "p1",
    date: "2026-09-11",
    exercise: "Seated Knee Extension",
    metrics: [
      { name: "Reps Completed", value: "12/12", target: "12", met: true },
      { name: "Range of Motion", value: "88°", target: "85°+", met: true },
      { name: "Symmetry (L/R)", value: "94%", target: "90%+", met: true },
      { name: "Pain Level", value: "2/10", target: "≤4", met: true },
    ],
    videoUrl: SAMPLE_VIDEO_URL,
    patientNote: "Felt strong today, no pain at all.",
  },
  {
    id: "s2",
    patientId: "p1",
    date: "2026-09-08",
    exercise: "Seated Knee Extension",
    metrics: [
      { name: "Reps Completed", value: "10/12", target: "12", met: false },
      { name: "Range of Motion", value: "83°", target: "85°+", met: false },
      { name: "Symmetry (L/R)", value: "91%", target: "90%+", met: true },
      { name: "Pain Level", value: "3/10", target: "≤4", met: true },
    ],
    videoUrl: SAMPLE_VIDEO_URL,
    patientNote: "Knee felt a little tight before reaching full extension.",
    clinicFeedback:
      "Good effort — let's ice for 10 min after each session this week and retest ROM Friday.",
  },
  {
    id: "s3",
    patientId: "p1",
    date: "2026-09-04",
    exercise: "Standing Wall Squat",
    metrics: [
      { name: "Reps Completed", value: "15/15", target: "15", met: true },
      { name: "Hold Duration", value: "30s", target: "30s+", met: true },
      { name: "Pain Level", value: "1/10", target: "≤4", met: true },
    ],
    videoUrl: SAMPLE_VIDEO_URL,
    clinicFeedback: "Nice consistency on the squat hold — keep it up.",
  },

  // Maria Gomez (p2) — Rotator Cuff, on track
  {
    id: "s4",
    patientId: "p2",
    date: "2026-09-10",
    exercise: "Shoulder External Rotation",
    metrics: [
      { name: "Reps Completed", value: "10/10", target: "10", met: true },
      { name: "Range of Motion", value: "62°", target: "60°+", met: true },
      { name: "Pain Level", value: "2/10", target: "≤5", met: true },
    ],
    videoUrl: SAMPLE_VIDEO_URL,
  },
  {
    id: "s5",
    patientId: "p2",
    date: "2026-09-06",
    exercise: "Scapular Retraction",
    metrics: [
      { name: "Reps Completed", value: "12/12", target: "12", met: true },
      { name: "Symmetry (L/R)", value: "88%", target: "85%+", met: true },
      { name: "Pain Level", value: "3/10", target: "≤5", met: true },
    ],
    videoUrl: SAMPLE_VIDEO_URL,
  },

  // James Chen (p3) — Lower Back Pain, overdue / mixed
  {
    id: "s6",
    patientId: "p3",
    date: "2026-09-05",
    exercise: "Pelvic Tilt",
    metrics: [
      { name: "Reps Completed", value: "8/15", target: "15", met: false },
      { name: "Session Duration", value: "6 min", target: "10 min", met: false },
      { name: "Pain Level", value: "6/10", target: "≤5", met: false },
    ],
    videoUrl: SAMPLE_VIDEO_URL,
    patientNote: "Lower back was sore most of the session, had to stop early.",
    clinicFeedback:
      "Thanks for letting us know — let's dial back to half reps until your next check-in, and avoid any forward flexion if it flares up.",
  },
  {
    id: "s7",
    patientId: "p3",
    date: "2026-08-30",
    exercise: "Bird Dog",
    metrics: [
      { name: "Reps Completed", value: "10/10", target: "10", met: true },
      { name: "Hold Duration", value: "5s", target: "5s+", met: true },
      { name: "Pain Level", value: "5/10", target: "≤5", met: true },
    ],
    videoUrl: SAMPLE_VIDEO_URL,
  },
  {
    id: "s8",
    patientId: "p3",
    date: "2026-08-24",
    exercise: "Pelvic Tilt",
    metrics: [
      { name: "Reps Completed", value: "15/15", target: "15", met: true },
      { name: "Session Duration", value: "9 min", target: "10 min", met: false },
      { name: "Pain Level", value: "7/10", target: "≤5", met: false },
    ],
    videoUrl: SAMPLE_VIDEO_URL,
  },

  // Priya Patel (p4) — Post-Op Hip, at risk
  {
    id: "s9",
    patientId: "p4",
    date: "2026-08-29",
    exercise: "Hip Abduction",
    metrics: [
      { name: "Reps Completed", value: "6/12", target: "12", met: false },
      { name: "Range of Motion", value: "18°", target: "25°+", met: false },
      { name: "Pain Level", value: "7/10", target: "≤5", met: false },
    ],
    videoUrl: SAMPLE_VIDEO_URL,
    patientNote: "Hip is still very painful, could barely get through half the reps.",
  },
  {
    id: "s10",
    patientId: "p4",
    date: "2026-08-20",
    exercise: "Hip Abduction",
    metrics: [
      { name: "Reps Completed", value: "8/12", target: "12", met: false },
      { name: "Range of Motion", value: "20°", target: "25°+", met: false },
      { name: "Pain Level", value: "6/10", target: "≤5", met: false },
    ],
    videoUrl: SAMPLE_VIDEO_URL,
  },

  // Daniel Okafor (p5) — Ankle Sprain, excellent
  {
    id: "s11",
    patientId: "p5",
    date: "2026-09-11",
    exercise: "Ankle Alphabet",
    metrics: [
      { name: "Reps Completed", value: "1 set", target: "1 set", met: true },
      { name: "Range of Motion", value: "34°", target: "30°+", met: true },
      { name: "Pain Level", value: "0/10", target: "≤3", met: true },
    ],
    videoUrl: SAMPLE_VIDEO_URL,
  },
  {
    id: "s12",
    patientId: "p5",
    date: "2026-09-09",
    exercise: "Single Leg Balance",
    metrics: [
      { name: "Hold Duration", value: "45s", target: "30s+", met: true },
      { name: "Pain Level", value: "0/10", target: "≤3", met: true },
    ],
    videoUrl: SAMPLE_VIDEO_URL,
  },

  // Sophie Laurent (p6) — Tennis Elbow, overdue / mixed
  {
    id: "s13",
    patientId: "p6",
    date: "2026-09-08",
    exercise: "Wrist Extensor Stretch",
    metrics: [
      { name: "Reps Completed", value: "10/10", target: "10", met: true },
      { name: "Hold Duration", value: "20s", target: "20s+", met: true },
      { name: "Pain Level", value: "4/10", target: "≤4", met: true },
    ],
    videoUrl: SAMPLE_VIDEO_URL,
    patientNote: "Wrist felt okay, slight ache at the end.",
  },
  {
    id: "s14",
    patientId: "p6",
    date: "2026-09-01",
    exercise: "Wrist Extensor Stretch",
    metrics: [
      { name: "Reps Completed", value: "7/10", target: "10", met: false },
      { name: "Hold Duration", value: "14s", target: "20s+", met: false },
      { name: "Pain Level", value: "5/10", target: "≤4", met: false },
    ],
    videoUrl: SAMPLE_VIDEO_URL,
  },
]

export function submissionsForPatient(patientId: string): Submission[] {
  return mockSubmissions
    .filter((s) => s.patientId === patientId)
    .sort((a, b) => (a.date < b.date ? 1 : -1))
}

export type HealthStatus = "On Track" | "Needs Attention" | "At Risk"

export function healthStatusForPatient(patientId: string): HealthStatus {
  const submissions = submissionsForPatient(patientId)
  const metrics = submissions.flatMap((s) => s.metrics)
  if (metrics.length === 0) return "Needs Attention"

  const metRatio = metrics.filter((m) => m.met).length / metrics.length
  if (metRatio >= 0.75) return "On Track"
  if (metRatio >= 0.5) return "Needs Attention"
  return "At Risk"
}
