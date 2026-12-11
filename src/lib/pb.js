import PocketBase from "pocketbase";

// Uses same-origin "/" so Vite dev proxy (/api -> 127.0.0.1:8090) works seamlessly
export const pb = new PocketBase("/");
pb.autoCancellation(false);

export function extractErrorMessage(err, fallback = "Something went wrong. Please try again.") {
  if (!err) return fallback;
  if (err?.data?.message) return err.data.message;
  if (err?.response?.message) return err.response.message;
  if (err?.message) return err.message;
  return fallback;
}

export async function signUpWithUsername(username, password) {
  const cleanUsername = username.trim();
  await pb.collection("users").create({
    username: cleanUsername,
    password,
    passwordConfirm: password,
  });
  return pb.collection("users").authWithPassword(cleanUsername, password);
}

export async function signInWithUsername(username, password) {
  return pb.collection("users").authWithPassword(username.trim(), password);
}

export function signOut() {
  pb.authStore.clear();
}

export async function fetchMyGarden() {
  const res = await pb.send("/api/garden/me", { method: "GET" });
  return res?.garden ?? null;
}

export async function createGarden(timezone) {
  const res = await pb.send("/api/garden/create", {
    method: "POST",
    body: { timezone },
  });
  return res.garden;
}

export async function joinGarden(inviteCode) {
  const res = await pb.send("/api/garden/join", {
    method: "POST",
    body: { invite_code: inviteCode },
  });
  return res.garden;
}

export async function fetchTodayEntry() {
  return pb.send("/api/garden/today", { method: "GET" });
}

export async function submitTodayAnswer(answer) {
  return pb.send("/api/garden/submit", {
    method: "POST",
    body: { answer },
  });
}

export async function fetchGardenHistory() {
  const res = await pb.send("/api/garden/history", { method: "GET" });
  return res?.items ?? [];
}
