import Link from "next/link"
import { notFound, redirect } from "next/navigation"
import { ArrowLeftIcon } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ExerciseUploadForm } from "@/components/exercise-upload-form"
import { fetchMyDashboard, UnauthorizedError } from "@/lib/api"
import { requireToken } from "@/lib/auth-server"

export default async function ExerciseUploadPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const token = await requireToken()

  let dashboard
  try {
    dashboard = await fetchMyDashboard(token)
  } catch (err) {
    if (err instanceof UnauthorizedError) redirect("/")
    return (
      <Card>
        <CardContent className="pt-6 text-muted-foreground">
          Couldn&apos;t reach the backend — make sure the API is running on{" "}
          <code>localhost:8000</code>.
        </CardContent>
      </Card>
    )
  }

  const exercise = dashboard.todaysExercises.find((e) => e.id === id)
  if (!exercise) notFound()

  return (
    <div className="flex flex-1 flex-col gap-4">
      <Link
        href="/dashboard"
        className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeftIcon className="size-4" />
        Back to Dashboard
      </Link>

      <Card className="mx-auto w-full max-w-xl">
        <CardHeader>
          <CardTitle>{exercise.name}</CardTitle>
          <p className="text-sm text-muted-foreground">
            {exercise.targetSets} sets × {exercise.targetReps} reps
          </p>
        </CardHeader>
        <CardContent className="flex flex-col gap-5">
          <p className="rounded-md bg-muted p-3 text-sm text-muted-foreground">
            {exercise.instructions}
          </p>
          <ExerciseUploadForm exercise={exercise} />
        </CardContent>
      </Card>
    </div>
  )
}
