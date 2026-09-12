const AUTH_KEY = "patient_dummy_auth"

export function isLoggedIn(): boolean {
  if (typeof window === "undefined") return false
  return window.localStorage.getItem(AUTH_KEY) === "1"
}

export function login(): void {
  window.localStorage.setItem(AUTH_KEY, "1")
}

export function logout(): void {
  window.localStorage.removeItem(AUTH_KEY)
}
