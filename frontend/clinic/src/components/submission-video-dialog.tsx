"use client"

import { PlayCircleIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog"

export function SubmissionVideoDialog({
  videoUrl,
  exercise,
  date,
}: {
  videoUrl: string
  exercise: string
  date: string
}) {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" size="sm" />}>
        <PlayCircleIcon />
        Watch Video
      </DialogTrigger>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>{exercise}</DialogTitle>
          <DialogDescription>
            Submitted {date} — for manual review
          </DialogDescription>
        </DialogHeader>
        <video
          controls
          className="w-full rounded-md border bg-black"
          src={videoUrl}
        >
          Your browser does not support video playback.
        </video>
      </DialogContent>
    </Dialog>
  )
}
