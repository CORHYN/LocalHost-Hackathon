const TOKEN_COOKIE = "patient_token"

export function setToken(token: string, expiresInMinutes: number): void {
  const maxAge = expiresInMinutes * 60
  document.cookie = `${TOKEN_COOKIE}=${token}; path=/; max-age=${maxAge}; samesite=lax`
}

export function clearToken(): void {
  document.cookie = `${TOKEN_COOKIE}=; path=/; max-age=0`
}

export function getClientToken(): string | null {
  if (typeof document === "undefined") return null
  const match = document.cookie.match(/(?:^|; )patient_token=([^;]*)/)
  return match ? decodeURIComponent(match[1]) : null
}
