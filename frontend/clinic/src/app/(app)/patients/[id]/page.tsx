import Link from "next/link"
import { notFound } from "next/navigation"
import {
  ArrowLeftIcon,
  CalendarCheckIcon,
  CheckCircle2Icon,
  HeartPulseIcon,
  ListChecksIcon,
  TrendingUpIcon,
  XCircleIcon,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SubmissionVideoDialog } from "@/components/submission-video-dialog"
import { SubmissionFeedback } from "@/components/submission-feedback"
import { PatientMessages } from "@/components/patient-messages"
import { PatientReportDialog } from "@/components/patient-report-dialog"
import {
  API_URL,
  fetchPatient,
  fetchPatientMessages,
  fetchPatientSubmissions,
  statusLabel,
  type AdherenceStatus,
  type HealthStatus,
} from "@/lib/api"

type Tone = "good" | "warn" | "bad"

const toneIconClasses: Record<Tone, string> = {
  good: "bg-green-500/10 text-green-600 dark:text-green-400",
  warn: "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400",
  bad: "bg-red-500/10 text-red-600 dark:text-red-400",
}

function healthVariant(status: HealthStatus): "default" | "secondary" | "destructive" {
  if (status === "On Track") return "default"
  if (status === "Needs Attention") return "secondary"
  return "destructive"
}

function healthTone(status: HealthStatus): Tone {
  if (status === "On Track") return "good"
  if (status === "Needs Attention") return "warn"
  return "bad"
}

function statusTone(status: AdherenceStatus): Tone {
  if (status === "on-time") return "good"
  if (status === "overdue") return "warn"
  return "bad"
}

function scoreTone(score: number): Tone {
  if (score >= 8) return "good"
  if (score >= 5) return "warn"
  return "bad"
}

function StatIcon({ tone, children }: { tone: Tone; children: React.ReactNode }) {
  return (
    <div
      className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${toneIconClasses[tone]}`}
    >
      {children}
    </div>
  )
}

export default async function PatientDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  let patient
  let submissions
  let messages
  try {
    patient = await fetchPatient(id)
    submissions = patient ? await fetchPatientSubmissions(id) : []
    messages = patient ? await fetchPatientMessages(id) : []
  } catch {
    return (
      <Card>
        <CardContent className="pt-6 text-muted-foreground">
          Couldn&apos;t reach the backend — make sure the API is running on{" "}
          <code>localhost:8000</code>.
        </CardContent>
      </Card>
    )
  }

  if (!patient) notFound()

  const health = patient.healthStatus

  return (
    <div className="flex flex-1 flex-col gap-4">
      <Link
        href="/patients"
        className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeftIcon className="size-4" />
        Back to Patients
      </Link>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-semibold">{patient.name}</h1>
          <p className="text-muted-foreground">{patient.condition}</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant={patient.status === "on-time" ? "default" : patient.status === "overdue" ? "secondary" : "destructive"}>
            {statusLabel[patient.status]}
          </Badge>
          <Badge variant={healthVariant(health)}>{health}</Badge>
          <PatientReportDialog patientName={patient.name} condition={patient.condition} />
        </div>
      </div>

      <div className="grid auto-rows-min gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Submissions
            </CardTitle>
          </CardHeader>
          <CardContent className="flex items-center gap-3">
            <StatIcon tone="good">
              <ListChecksIcon className="size-5" />
            </StatIcon>
            <p className="text-2xl font-semibold">{submissions.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Adherence
            </CardTitle>
          </CardHeader>
          <CardContent className="flex items-center gap-3">
            <StatIcon tone={statusTone(patient.status)}>
              <CalendarCheckIcon className="size-5" />
            </StatIcon>
            <p className="text-2xl font-semibold">{statusLabel[patient.status]}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Compliance Score
            </CardTitle>
          </CardHeader>
          <CardContent className="flex items-center gap-3">
            <StatIcon tone={scoreTone(patient.score)}>
              <TrendingUpIcon className="size-5" />
            </StatIcon>
            <p className="text-2xl font-semibold">{patient.score}/10</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Health Status
            </CardTitle>
          </CardHeader>
          <CardContent className="flex items-center gap-3">
            <StatIcon tone={healthTone(health)}>
              <HeartPulseIcon className="size-5" />
            </StatIcon>
            <p className="text-2xl font-semibold">{health}</p>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold">Upload History</h2>
        {submissions.length === 0 && (
          <Card>
            <CardContent className="pt-6 text-muted-foreground">
              No submissions yet.
            </CardContent>
          </Card>
        )}
        {submissions.map((submission) => (
          <Card key={submission.id}>
            <CardHeader className="flex-row items-center justify-between space-y-0">
              <div>
                <CardTitle className="text-base">{submission.exercise}</CardTitle>
                <p className="text-sm text-muted-foreground">{submission.date}</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant={submission.score >= 8 ? "default" : submission.score >= 5 ? "secondary" : "destructive"}>
                  Score: {submission.score}/10
                </Badge>
                <SubmissionVideoDialog
                  videoUrl={`${API_URL}${submission.videoUrl}`}
                  exercise={submission.exercise}
                  date={submission.date}
                />
              </div>
            </CardHeader>
            <CardContent>
              {submission.metrics.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  Video stored — detailed metrics analysis isn&apos;t built yet, so the
                  score above is a demo placeholder.
                </p>
              ) : (
                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                  {submission.metrics.map((metric) => (
                    <div
                      key={metric.name}
                      className="flex items-center gap-2 rounded-md border p-2"
                    >
                      {metric.met ? (
                        <CheckCircle2Icon className="size-4 shrink-0 text-green-600 dark:text-green-400" />
                      ) : (
                        <XCircleIcon className="size-4 shrink-0 text-red-600 dark:text-red-400" />
                      )}
                      <div className="text-sm">
                        <p className="font-medium">{metric.name}</p>
                        <p className="text-muted-foreground">
                          {metric.value} (target: {metric.target})
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              <SubmissionFeedback
                submissionId={submission.id}
                patientNote={submission.patientNote ?? undefined}
                initialFeedback={submission.clinicFeedback ?? undefined}
              />
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Messages</CardTitle>
        </CardHeader>
        <CardContent>
          <PatientMessages patientId={id} initialMessages={messages} />
        </CardContent>
      </Card>
    </div>
  )
}
