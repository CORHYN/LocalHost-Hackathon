import { redirect } from "next/navigation"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MessageThread } from "@/components/message-thread"
import { fetchMe, fetchMyMessages, UnauthorizedError } from "@/lib/api"
import { requireToken } from "@/lib/auth-server"

export default async function MessagesPage() {
  const token = await requireToken()

  let me, messages
  try {
    ;[me, messages] = await Promise.all([fetchMe(token), fetchMyMessages(token)])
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
        <h1 className="text-2xl font-semibold">Messages</h1>
        <p className="text-muted-foreground">Chat with your clinic.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">{me.clinicName}</CardTitle>
        </CardHeader>
        <CardContent>
          <MessageThread initialMessages={messages} />
        </CardContent>
      </Card>
    </div>
  )
}
