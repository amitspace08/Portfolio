const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.replace(/\/$/, "");
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

async function request(path, options = {}) {
  if (!isSupabaseConfigured) {
    throw new Error("Supabase is not configured. Add the required VITE_SUPABASE environment variables.");
  }

  const response = await fetch(`${supabaseUrl}${path}`, {
    ...options,
    headers: {
      apikey: supabaseAnonKey,
      "Content-Type": "application/json",
      ...options.headers,
    },
  });
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(data?.msg || data?.message || data?.error_description || "Supabase request failed.");
  }
  return data;
}

export function submitMessage(message) {
  return request("/rest/v1/messages", {
    method: "POST",
    headers: { Prefer: "return=minimal" },
    body: JSON.stringify(message),
  });
}

export function signIn(email, password) {
  return request("/auth/v1/token?grant_type=password", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export function sendPasswordRecovery(email, redirectTo) {
  return request("/auth/v1/recover", {
    method: "POST",
    body: JSON.stringify({ email, redirect_to: redirectTo }),
  });
}

export function updatePassword(accessToken, password) {
  return request("/auth/v1/user", {
    method: "PUT",
    headers: { Authorization: `Bearer ${accessToken}` },
    body: JSON.stringify({ password }),
  });
}

export function fetchMessages(accessToken) {
  return request("/rest/v1/messages?select=id,name,email,message,created_at&order=created_at.desc", {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
}
