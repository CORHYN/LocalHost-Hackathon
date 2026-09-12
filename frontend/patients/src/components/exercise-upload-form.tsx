"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { CheckCircle2Icon, UploadIcon, VideoIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import type { TodayExercise } from "@/lib/mock-me"

export function ExerciseUploadForm({ exercise }: { exercise: TodayExercise }) {
  const router = useRouter()
  const [file, setFile] = useState<File | null>(null)
  const [note, setNote] = useState("")
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    // Dummy submit — no backend/upload endpoint wired up yet.
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-3 py-10 text-center">
        <CheckCircle2Icon className="size-10 text-primary" />
        <p className="text-lg font-medium">Uploaded!</p>
        <p className="max-w-sm text-sm text-muted-foreground">
          Your {exercise.name.toLowerCase()} video has been sent to your clinic for
          review.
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

      <Button type="submit" disabled={!file}>
        Submit to Clinic
      </Button>
    </form>
  )
}
