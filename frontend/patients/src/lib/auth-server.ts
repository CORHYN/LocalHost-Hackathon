import { cookies } from "next/headers"
import { redirect } from "next/navigation"

export async function requireToken(): Promise<string> {
  const store = await cookies()
  const token = store.get("patient_token")?.value
  if (!token) redirect("/")
  return token
}
