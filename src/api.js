const API = "/api";

function getToken() {
  return localStorage.getItem("token");
}

export async function request(path, options = {}) {
  const token = getToken();
  const headers = { "Content-Type": "application/json", ...options.headers };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const res = await fetch(`${API}${path}`, { ...options, headers });

  if (res.status === 401) {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.reload();
    throw new Error("Session expired");
  }

  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Request failed");
  return data;
}

export function login(username, password) {
  return request("/auth/login", {
    method: "POST",
    body: JSON.stringify({ username, password }),
  });
}

export function signup(username, password) {
  return request("/auth/signup", {
    method: "POST",
    body: JSON.stringify({ username, password }),
  });
}

export function getMe() {
  return request("/auth/me");
}

export function googleAuth(email, name) {
  return request("/auth/google", {
    method: "POST",
    body: JSON.stringify({ email, name }),
  });
}

export function getConversations() {
  return request("/conversations");
}

export function getCharacterConversations(characterId) {
  return request(`/conversations/${characterId}`);
}

export function getConversation(characterId, conversationId) {
  return request(`/conversations/${characterId}/${conversationId}`);
}

export function saveConversation(characterId, characterName, messages, conversationId) {
  return request("/conversations/save", {
    method: "POST",
    body: JSON.stringify({ characterId, characterName, messages, conversationId }),
  });
}

export function deleteConversation(conversationId) {
  return request(`/conversations/${conversationId}`, {
    method: "DELETE",
  });
}
