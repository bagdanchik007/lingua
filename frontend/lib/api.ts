const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api/v1";

export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("access_token");
}

export function setToken(token: string) {
  localStorage.setItem("access_token", token);
}

export function clearToken() {
  localStorage.removeItem("access_token");
}

type FetchOptions = RequestInit & { auth?: boolean };

export async function apiFetch<T = unknown>(
  path: string,
  options: FetchOptions = {}
): Promise<T> {
  const { auth = false, headers, ...rest } = options;
  const h: HeadersInit = {
    "Content-Type": "application/json",
    ...(headers || {}),
  };
  if (auth) {
    const token = getToken();
    if (token) (h as Record<string, string>)["Authorization"] = `Bearer ${token}`;
  }
  const res = await fetch(`${API_URL}${path}`, { ...rest, headers: h });
  if (!res.ok) {
    let detail = res.statusText;
    try {
      const body = await res.json();
      detail = body.detail || JSON.stringify(body);
    } catch { /* ignore */ }
    throw new Error(typeof detail === "string" ? detail : "Request failed");
  }
  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

export async function login(email: string, password: string) {
  const body = new URLSearchParams();
  body.set("username", email);
  body.set("password", password);
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  if (!res.ok) throw new Error("Login fehlgeschlagen");
  return res.json() as Promise<{ access_token: string; token_type: string }>;
}

export async function register(email: string, password: string, fullName?: string) {
  return apiFetch("/auth/register", {
    method: "POST",
    body: JSON.stringify({
      email,
      password,
      full_name: fullName || null,
      preferred_language_code: "de",
      daily_goal_minutes: 15,
    }),
  });
}

export async function getMe() {
  return apiFetch<{
    id: number;
    email: string;
    full_name: string | null;
    preferred_language_code: string | null;
    daily_goal_minutes: number;
  }>("/auth/me", { auth: true });
}

export async function updateMe(payload: {
  full_name?: string;
  preferred_language_code?: string;
  daily_goal_minutes?: number;
}) {
  return apiFetch("/users/me", {
    method: "PATCH",
    auth: true,
    body: JSON.stringify(payload),
  });
}

export async function getDashboard() {
  return apiFetch<Record<string, unknown>>("/dashboard/", { auth: true });
}

export async function getLanguages() {
  return apiFetch<Array<{ id: number; code: string; name: string }>>("/languages/", { auth: true });
}

export async function getFocusLanguages() {
  const all = await getLanguages();
  return all.filter((l) => l.code === "de" || l.code === "en");
}

export async function getGrammar(languageId?: number) {
  const q = languageId ? `?language_id=${languageId}` : "";
  return apiFetch<Array<{ id: number; title: string; slug: string; explanation?: string }>>(
    `/grammar/${q}`,
    { auth: true }
  );
}

export async function getGrammarTopic(id: number) {
  return apiFetch<{
    id: number;
    title: string;
    slug: string;
    explanation?: string;
    examples?: string;
  }>(`/grammar/${id}`, { auth: true });
}

export async function getVocabulary(languageId: number) {
  return apiFetch<{ items: Array<{ id: number; word: string; translation: string }> }>(
    `/vocabulary/?language_id=${languageId}&limit=50`,
    { auth: true }
  );
}

export async function getDueVocabulary(limit = 10) {
  return apiFetch<
    Array<{ id: number; vocabulary_id: number; vocabulary?: { word: string; translation: string } }>
  >(`/vocabulary/due?limit=${limit}`, { auth: true });
}

export async function reviewVocabulary(vocabularyId: number, quality: number) {
  return apiFetch("/vocabulary/review", {
    method: "POST",
    auth: true,
    body: JSON.stringify({ vocabulary_id: vocabularyId, quality }),
  });
}

export async function getExercises(languageId?: number) {
  const q = languageId ? `?language_id=${languageId}&limit=20` : "?limit=20";
  return apiFetch<
    Array<{
      id: number;
      exercise_type: string;
      prompt: string;
      alternatives?: { options?: string[] } | null;
      difficulty: number;
    }>
  >(`/exercises/${q}`, { auth: true });
}

export async function checkExercise(exerciseId: number, userAnswer: string) {
  return apiFetch<{
    exercise_id: number;
    is_correct: boolean;
    correct_answer: string;
    explanation?: string | null;
    xp_gained: number;
  }>("/exercises/check", {
    method: "POST",
    auth: true,
    body: JSON.stringify({ exercise_id: exerciseId, user_answer: userAnswer }),
  });
}

export async function getAdaptiveNext() {
  return apiFetch<Record<string, unknown>>("/adaptive/next", { auth: true });
}

export async function createConversation(languageCode = "de", mode = "free") {
  return apiFetch<{ id: number; language_code: string; mode: string; title: string | null }>(
    "/conversations/",
    {
      method: "POST",
      auth: true,
      body: JSON.stringify({ language_code: languageCode, mode, title: null }),
    }
  );
}

export async function listConversations() {
  return apiFetch<Array<{ id: number; language_code: string; mode: string; title: string | null }>>(
    "/conversations/",
    { auth: true }
  );
}

export async function listMessages(conversationId: number) {
  return apiFetch<Array<{ id: number; role: string; content: string }>>(
    `/conversations/${conversationId}/messages`,
    { auth: true }
  );
}

export async function sendMessage(conversationId: number, content: string) {
  return apiFetch<{
    user_message: { id: number; role: string; content: string };
    assistant_message: { id: number; role: string; content: string };
  }>(`/conversations/${conversationId}/messages`, {
    method: "POST",
    auth: true,
    body: JSON.stringify({ content }),
  });
}

export async function startSession(languageId?: number) {
  return apiFetch("/sessions/start", {
    method: "POST",
    auth: true,
    body: JSON.stringify({ language_id: languageId ?? null, note: null }),
  });
}

export async function endSession(sessionId: number, exercisesDone = 0) {
  return apiFetch(`/sessions/${sessionId}/end`, {
    method: "POST",
    auth: true,
    body: JSON.stringify({ exercises_done: exercisesDone }),
  });
}

export async function getActiveSession() {
  return apiFetch<{ id: number; is_active: boolean } | null>("/sessions/active", { auth: true });
}

export async function getAchievements() {
  return apiFetch<Array<{ id: number; code: string; title: string; description: string }>>(
    "/achievements/",
    { auth: true }
  );
}

export async function getMyAchievements() {
  return apiFetch<Array<{ id: number; achievement_id: number }>>("/achievements/me", {
    auth: true,
  });
}

export async function getLeaderboard(limit = 20) {
  return apiFetch<{ items: Array<{ rank: number; display_name: string; total_xp: number }> }>(
    `/leaderboard/xp?limit=${limit}`,
    { auth: true }
  );
}

export async function getNotifications(unreadOnly = false) {
  const q = unreadOnly ? "?unread_only=true" : "";
  return apiFetch<
    Array<{ id: number; title: string; body: string; category: string; is_read: boolean }>
  >(`/notifications/${q}`, { auth: true });
}

export async function markNotificationRead(id: number) {
  return apiFetch(`/notifications/${id}/read`, { method: "POST", auth: true });
}

export async function getLessons(languageId?: number) {
  const q = languageId ? `?language_id=${languageId}` : "";
  return apiFetch<
    Array<{ id: number; title: string; slug: string; estimated_minutes: number; description?: string }>
  >(`/lessons/${q}`, { auth: true });
}

export async function evaluateSpeaking(referenceText: string, transcript?: string, languageCode = "de") {
  return apiFetch<{
    id: number;
    score: number;
    feedback: string | null;
    reference_text: string;
  }>("/speaking/evaluate", {
    method: "POST",
    auth: true,
    body: JSON.stringify({
      reference_text: referenceText,
      transcript: transcript || null,
      language_code: languageCode,
    }),
  });
}

export async function submitFeedback(message: string, category = "general") {
  return apiFetch("/feedback/", {
    method: "POST",
    auth: true,
    body: JSON.stringify({ message, category }),
  });
}
