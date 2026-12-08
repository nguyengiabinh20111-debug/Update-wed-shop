async function syncCurrentUser() {
  const token = getToken();
  if (!token) {
    return getStoredUser();
  }
  try {
    const data = await apiRequest("/api/auth/me", { method: "GET" });
    if (data && data.user) {
      localStorage.setItem("rc_user", JSON.stringify(data.user));
      return data.user;
    }
  } catch (err) {
    const msg = String(err?.message || "");
    if (msg.includes("401")) {
      clearSession();
      return null;
    }
    return getStoredUser();
  }
  return getStoredUser();
}
