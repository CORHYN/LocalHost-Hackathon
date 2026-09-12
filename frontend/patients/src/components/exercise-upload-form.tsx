"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { CheckCircle2Icon, PartyPopperIcon, UploadIcon, VideoIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { submitExercise, type ExerciseOut } from "@/lib/api"
import { getClientToken } from "@/lib/auth"

const LOW_SCORE_THRESHOLD = 4
const PERFECT_SCORE = 10

export function ExerciseUploadForm({ exercise }: { exercise: ExerciseOut }) {
  const router = useRouter()
  const [file, setFile] = useState<File | null>(null)
  const [note, setNote] = useState("")
  const [score, setScore] = useState<number | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!file) return
    const token = getClientToken()
    if (!token) {
      router.push("/")
      return
    }
    setSubmitting(true)
    setError(null)
    try {
      const submission = await submitExercise(token, exercise.name, note, file)
      setScore(submission.score)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to submit")
    } finally {
      setSubmitting(false)
    }
  }

  if (score !== null) {
    const isPerfect = score >= PERFECT_SCORE
    const isLow = score < LOW_SCORE_THRESHOLD

    return (
      <div className="flex flex-col items-center gap-3 py-10 text-center">
        {isPerfect ? (
          <PartyPopperIcon className="size-10 text-primary" />
        ) : (
          <CheckCircle2Icon className="size-10 text-primary" />
        )}
        <p className="text-lg font-medium">
          {isPerfect ? "Congrats — you hit your goal today! 🎉" : "Uploaded!"}
        </p>
        <p className="text-2xl font-semibold">{score}/10</p>
        <p className="max-w-sm text-sm text-muted-foreground">
          {isPerfect
            ? "Perfect form on this one — keep it up!"
            : isLow
              ? "Your clinic will take a closer look at this session and follow up shortly."
              : `Your ${exercise.name.toLowerCase()} video has been sent to your clinic for review.`}
        </p>
        <Button className="mt-2" onClick={() => router.push("/dashboard")}>
          Back to Dashboard
        </Button>
      </div>
    )
  }

  return (
    <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-2">
        <Label htmlFor="video">Session Video</Label>
        <label
          htmlFor="video"
          className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed p-8 text-center text-sm text-muted-foreground hover:bg-accent"
        >
          {file ? (
            <>
              <VideoIcon className="size-6 text-primary" />
              <span className="font-medium text-foreground">{file.name}</span>
              <span>Click to choose a different file</span>
            </>
          ) : (
            <>
              <UploadIcon className="size-6" />
              <span>Click to select a video of this exercise</span>
            </>
          )}
        </label>
        <input
          id="video"
          type="file"
          accept="video/*"
          className="hidden"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          required
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="note">Note to your clinic (optional)</Label>
        <Textarea
          id="note"
          placeholder="Anything you'd like your clinic to know about this session — pain, difficulty, questions..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
          rows={4}
        />
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}

      <Button type="submit" disabled={!file || submitting}>
        {submitting ? "Uploading..." : "Submit to Clinic"}
      </Button>
    </form>
  )
}
