import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeftIcon, CheckCircle2Icon, XCircleIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { mockPatients, statusLabel } from "@/lib/mock-patients"
import {
  healthStatusForPatient,
  submissionsForPatient,
  type HealthStatus,
} from "@/lib/mock-submissions"

function healthVariant(status: HealthStatus): "default" | "secondary" | "destructive" {
  if (status === "On Track") return "default"
  if (status === "Needs Attention") return "secondary"
  return "destructive"
}

export default async function PatientDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const patient = mockPatients.find((p) => p.id === id)
  if (!patient) notFound()

  const submissions = submissionsForPatient(id)
  const health = healthStatusForPatient(id)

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
        <div className="flex gap-2">
          <Badge variant={patient.status === "on-time" ? "default" : patient.status === "overdue" ? "secondary" : "destructive"}>
            {statusLabel[patient.status]}
          </Badge>
          <Badge variant={healthVariant(health)}>{health}</Badge>
        </div>
      </div>

      <div className="grid auto-rows-min gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Submissions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">{submissions.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Adherence
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">{statusLabel[patient.status]}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Compliance Score
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">{patient.score}/10</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Health Status
            </CardTitle>
          </CardHeader>
          <CardContent>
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
              <Badge
                variant={
                  submission.metrics.every((m) => m.met) ? "default" : "secondary"
                }
              >
                {submission.metrics.filter((m) => m.met).length}/
                {submission.metrics.length} metrics met
              </Badge>
            </CardHeader>
            <CardContent>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                {submission.metrics.map((metric) => (
                  <div
                    key={metric.name}
                    className="flex items-start gap-2 rounded-md border p-2"
                  >
                    {metric.met ? (
                      <CheckCircle2Icon className="mt-0.5 size-4 shrink-0 text-green-600 dark:text-green-400" />
                    ) : (
                      <XCircleIcon className="mt-0.5 size-4 shrink-0 text-red-600 dark:text-red-400" />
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
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
