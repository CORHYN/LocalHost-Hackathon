import Link from "next/link"
import {
  CalendarCheckIcon,
  ChevronRightIcon,
  HeartPulseIcon,
  ListChecksIcon,
  MessageCircleIcon,
  TrendingUpIcon,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  currentPatient,
  latestFeedback,
  myMetrics,
  statusLabel,
  todaysExercises,
  type AdherenceStatus,
  type HealthStatus,
} from "@/lib/mock-me"

type Tone = "good" | "warn" | "bad"

const toneIconClasses: Record<Tone, string> = {
  good: "bg-primary/15 text-primary",
  warn: "bg-yellow-500/15 text-yellow-700 dark:text-yellow-400",
  bad: "bg-red-500/15 text-red-600 dark:text-red-400",
}

function statusTone(status: AdherenceStatus): Tone {
  if (status === "on-time") return "good"
  if (status === "overdue") return "warn"
  return "bad"
}

function healthTone(status: HealthStatus): Tone {
  if (status === "On Track") return "good"
  if (status === "Needs Attention") return "warn"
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

export default function DashboardPage() {
  return (
    <div className="flex flex-1 flex-col gap-4">
      <div>
        <h1 className="text-2xl font-semibold">Welcome back, {currentPatient.name.split(" ")[0]}</h1>
        <p className="text-muted-foreground">{currentPatient.condition}</p>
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
            <p className="text-2xl font-semibold">{myMetrics.totalSubmissions}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Adherence
            </CardTitle>
          </CardHeader>
          <CardContent className="flex items-center gap-3">
            <StatIcon tone={statusTone(myMetrics.adherenceStatus)}>
              <CalendarCheckIcon className="size-5" />
            </StatIcon>
            <p className="text-2xl font-semibold">
              {statusLabel[myMetrics.adherenceStatus]}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Compliance Score
            </CardTitle>
          </CardHeader>
          <CardContent className="flex items-center gap-3">
            <StatIcon tone={scoreTone(myMetrics.score)}>
              <TrendingUpIcon className="size-5" />
            </StatIcon>
            <p className="text-2xl font-semibold">{myMetrics.score}/10</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Health Status
            </CardTitle>
          </CardHeader>
          <CardContent className="flex items-center gap-3">
            <StatIcon tone={healthTone(myMetrics.healthStatus)}>
              <HeartPulseIcon className="size-5" />
            </StatIcon>
            <p className="text-2xl font-semibold">{myMetrics.healthStatus}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex-row items-center gap-2 space-y-0">
          <MessageCircleIcon className="size-4 text-primary" />
          <CardTitle className="text-base">Latest Feedback from Your Clinic</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">{latestFeedback.message}</p>
          <p className="mt-2 text-xs text-muted-foreground">
            — {latestFeedback.clinician}, {latestFeedback.date}
          </p>
          <Link
            href="/feedback"
            className="mt-3 inline-block text-sm font-medium text-primary hover:underline"
          >
            View all feedback →
          </Link>
        </CardContent>
      </Card>

      <div className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold">Today&apos;s Exercises</h2>
        <div className="flex flex-col gap-2">
          {todaysExercises.map((exercise) => (
            <Link key={exercise.id} href={`/exercises/${exercise.id}`}>
              <Card className="transition-colors hover:bg-accent">
                <CardContent className="flex items-center justify-between gap-3 py-3">
                  <div>
                    <p className="font-medium">{exercise.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {exercise.targetSets} sets × {exercise.targetReps} reps
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">Not yet uploaded</Badge>
                    <ChevronRightIcon className="size-4 text-muted-foreground" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
