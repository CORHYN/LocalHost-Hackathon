"use client"

import { useState } from "react"
import { MessageSquareQuoteIcon, PencilIcon, SendIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { updateSubmissionFeedback } from "@/lib/api"

export function SubmissionFeedback({
  submissionId,
  patientNote,
  initialFeedback,
}: {
  submissionId: string
  patientNote?: string
  initialFeedback?: string
}) {
  const [feedback, setFeedback] = useState(initialFeedback ?? "")
  const [sent, setSent] = useState(Boolean(initialFeedback))
  const [editing, setEditing] = useState(!initialFeedback)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSend(e: React.FormEvent) {
    e.preventDefault()
    if (!feedback.trim()) return
    setSaving(true)
    setError(null)
    try {
      await updateSubmissionFeedback(submissionId, feedback)
      setSent(true)
      setEditing(false)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send feedback")
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="mt-4 flex flex-col gap-3 border-t pt-3">
      {patientNote && (
        <div className="flex items-start gap-2 rounded-md bg-muted p-3 text-sm">
          <MessageSquareQuoteIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
          <div>
            <p className="font-medium">Patient note</p>
            <p className="text-muted-foreground">{patientNote}</p>
          </div>
        </div>
      )}

      {sent && !editing ? (
        <div className="flex items-start justify-between gap-2 rounded-md border p-3 text-sm">
          <div>
            <p className="font-medium">Your feedback</p>
            <p className="text-muted-foreground">{feedback}</p>
          </div>
          <Button variant="ghost" size="sm" onClick={() => setEditing(true)}>
            <PencilIcon />
            Edit
          </Button>
        </div>
      ) : (
        <form className="flex flex-col gap-2" onSubmit={handleSend}>
          <Textarea
            placeholder="Write feedback for the patient about this submission..."
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            rows={3}
          />
          {error && <p className="text-sm text-destructive">{error}</p>}
          <Button
            type="submit"
            size="sm"
            className="self-end"
            disabled={!feedback.trim() || saving}
          >
            <SendIcon />
            {saving ? "Sending..." : "Send Feedback"}
          </Button>
        </form>
      )}
    </div>
  )
}
