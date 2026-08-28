const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

async function getSession() {
  const { data } = await supabaseClient.auth.getSession();
  return data.session;
}

async function requireLogin() {
  const session = await getSession();
  if (!session) {
    window.location.href = "index.html";
    return null;
  }
  const el = document.getElementById("petugas-email");
  if (el) el.textContent = session.user.email;
  return session;
}

async function doLogin(email, password) {
  return supabaseClient.auth.signInWithPassword({ email, password });
}

async function doLogout() {
  await supabaseClient.auth.signOut();
  window.location.href = "index.html";
}
