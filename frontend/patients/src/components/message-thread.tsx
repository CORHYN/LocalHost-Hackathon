"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { SendIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { sendMyMessage, type Message } from "@/lib/api"
import { getClientToken } from "@/lib/auth"

export function MessageThread({ initialMessages }: { initialMessages: Message[] }) {
  const router = useRouter()
  const [messages, setMessages] = useState(initialMessages)
  const [text, setText] = useState("")
  const [sending, setSending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSend(e: React.FormEvent) {
    e.preventDefault()
    if (!text.trim()) return
    const token = getClientToken()
    if (!token) {
      router.push("/")
      return
    }
    setSending(true)
    setError(null)
    try {
      const message = await sendMyMessage(token, text)
      setMessages((prev) => [...prev, message])
      setText("")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send message")
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex min-h-40 flex-col gap-2 overflow-y-auto rounded-md border p-3">
        {messages.length === 0 && (
          <p className="text-sm text-muted-foreground">
            No messages yet — say hello to your clinic.
          </p>
        )}
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex flex-col rounded-md p-2 text-sm ${
              message.sender === "patient"
                ? "ml-auto max-w-[80%] bg-primary text-primary-foreground"
                : "mr-auto max-w-[80%] bg-muted"
            }`}
          >
            <p>{message.text}</p>
            <p
              className={`mt-1 text-[10px] ${
                message.sender === "patient"
                  ? "text-primary-foreground/70"
                  : "text-muted-foreground"
              }`}
            >
              {new Date(message.createdAt).toLocaleString()}
            </p>
          </div>
        ))}
      </div>

      <form onSubmit={handleSend} className="flex flex-col gap-2">
        <Textarea
          placeholder="Message your clinic..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={2}
        />
        {error && <p className="text-sm text-destructive">{error}</p>}
        <Button
          type="submit"
          size="sm"
          className="self-end"
          disabled={!text.trim() || sending}
        >
          <SendIcon />
          {sending ? "Sending..." : "Send"}
        </Button>
      </form>
    </div>
  )
}
