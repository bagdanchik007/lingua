/** Zusätzliche API-Helfer, getrennt gehalten für klare Commits. */
import { apiFetch } from "./api";

export async function addFavorite(vocabularyId: number) {
  return apiFetch("/favorites/", {
    method: "POST",
    auth: true,
    body: JSON.stringify({ vocabulary_id: vocabularyId }),
  });
}

export async function listFavorites() {
  return apiFetch<
    Array<{ id: number; vocabulary_id: number; vocabulary?: { word: string; translation: string } }>
  >("/favorites/", { auth: true });
}

export async function globalSearch(q: string) {
  return apiFetch<{
    grammar?: Array<{ id: number; title: string; slug: string }>;
    vocabulary?: Array<{ id: number; word: string; translation: string }>;
  }>(`/search/?q=${encodeURIComponent(q)}`, { auth: true });
}

export async function changePassword(currentPassword: string, newPassword: string) {
  return apiFetch("/users/me/password", {
    method: "POST",
    auth: true,
    body: JSON.stringify({
      current_password: currentPassword,
      new_password: newPassword,
    }),
  });
}
