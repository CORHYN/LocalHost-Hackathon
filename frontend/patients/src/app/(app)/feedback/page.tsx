import { redirect } from "next/navigation"
import { MessageCircleIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { fetchMyFeedback, UnauthorizedError } from "@/lib/api"
import { requireToken } from "@/lib/auth-server"

export default async function FeedbackHistoryPage() {
  const token = await requireToken()

  let feedbackHistory
  try {
    feedbackHistory = await fetchMyFeedback(token)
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

  return (
    <div className="flex flex-1 flex-col gap-4">
      <div>
        <h1 className="text-2xl font-semibold">Feedback History</h1>
        <p className="text-muted-foreground">
          Everything your clinic has said about your sessions.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {feedbackHistory.length === 0 && (
          <Card>
            <CardContent className="pt-6 text-muted-foreground">
              No feedback yet.
            </CardContent>
          </Card>
        )}
        {feedbackHistory.map((entry) => (
          <Card key={entry.id}>
            <CardHeader className="flex-row items-center justify-between space-y-0">
              <div className="flex items-center gap-2">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
                  <MessageCircleIcon className="size-4" />
                </div>
                <div>
                  <CardTitle className="text-base">{entry.clinician}</CardTitle>
                  <p className="text-sm text-muted-foreground">{entry.date}</p>
                </div>
              </div>
              <Badge variant="secondary">{entry.exercise}</Badge>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{entry.message}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
