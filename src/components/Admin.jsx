import { useCallback, useEffect, useState } from "react";
import {
  fetchMessages,
  isSupabaseConfigured,
  sendPasswordRecovery,
  signIn,
  updatePassword,
} from "../lib/supabase";
import styles from "../styles/Admin.module.css";

const SESSION_KEY = "portfolio_admin_session";

function Admin() {
  const [session, setSession] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(SESSION_KEY));
    } catch {
      return null;
    }
  });
  const [messages, setMessages] = useState([]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [recoverySent, setRecoverySent] = useState(false);
  const [recoveryToken, setRecoveryToken] = useState(() => {
    const params = new URLSearchParams(window.location.hash.slice(1));
    return params.get("type") === "recovery" ? params.get("access_token") : null;
  });
  const [loading, setLoading] = useState(false);

  const loadMessages = useCallback(async (token) => {
    setLoading(true);
    setError("");
    try {
      setMessages(await fetchMessages(token));
    } catch (err) {
      setError(err.message);
      if (/JWT|token|auth/i.test(err.message)) {
        localStorage.removeItem(SESSION_KEY);
        setSession(null);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // Loading the authenticated inbox is synchronization with the Supabase API.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (session?.access_token) loadMessages(session.access_token);
  }, [session, loadMessages]);

  const handleLogin = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const result = await signIn(email, password);
      localStorage.setItem(SESSION_KEY, JSON.stringify(result));
      setSession(result);
      setPassword("");
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem(SESSION_KEY);
    setSession(null);
    setMessages([]);
  };

  const handlePasswordRecovery = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    setNotice("");
    try {
      await sendPasswordRecovery(email, `${window.location.origin}/admin`);
      setRecoverySent(true);
      setNotice("If an account exists for this email, a password reset link has been sent. Check your inbox and spam folder.");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordUpdate = async (event) => {
    event.preventDefault();
    if (!recoveryToken) return;
    setLoading(true);
    setError("");
    setNotice("");
    try {
      await updatePassword(recoveryToken, newPassword);
      window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
      setRecoveryToken(null);
      setNewPassword("");
      setNotice("Password updated. You can now sign in with your new password.");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <a href="/" className={styles.back}>← Portfolio</a>
        <span>AMIT KUMAR <b>·</b> ADMIN</span>
      </header>

      {!isSupabaseConfigured ? (
        <section className={styles.panel}>
          <p className={styles.eyebrow}>ADMIN DASHBOARD</p>
          <h1>Connect your message inbox</h1>
          <p>Configure your Supabase project to sign in and view contact form submissions.</p>
          <p className={styles.help}>Set <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> in your local <code>.env</code> file, then restart the development server.</p>
          <a className={styles.back} href="https://supabase.com/dashboard" target="_blank" rel="noreferrer">Open Supabase →</a>
        </section>
      ) : recoveryToken ? (
        <section className={styles.panel}>
          <p className={styles.eyebrow}>ACCOUNT RECOVERY</p>
          <h1>Set a new password</h1>
          <p>Choose a new password for your admin account.</p>
          <form className={styles.form} onSubmit={handlePasswordUpdate}>
            <label>New password<input type="password" autoComplete="new-password" minLength={8} value={newPassword} onChange={(event) => setNewPassword(event.target.value)} required /></label>
            {error && <p className={styles.error}>{error}</p>}
            {notice && <p className={styles.notice}>{notice}</p>}
            <button disabled={loading}>{loading ? "Updating…" : "Update password"}</button>
          </form>
        </section>
      ) : !session?.access_token ? (
        <section className={styles.panel}>
          <p className={styles.eyebrow}>PRIVATE AREA</p>
          <h1>Admin sign in</h1>
          <p>Sign in with the admin account created in your Supabase project.</p>
          {!recoverySent ? (
            <form className={styles.form} onSubmit={handleLogin}>
              <label>Email<input type="email" autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} required /></label>
              <label>Password<input type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required /></label>
              {error && <p className={styles.error}>{error}</p>}
              <button disabled={loading}>{loading ? "Signing in…" : "Sign in"}</button>
              <button className={styles.textButton} type="button" onClick={() => { setError(""); setRecoverySent(true); }}>
                Forgot password?
              </button>
            </form>
          ) : (
            <form className={styles.form} onSubmit={handlePasswordRecovery}>
              <label>Email<input type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></label>
              {error && <p className={styles.error}>{error}</p>}
              {notice && <p className={styles.notice}>{notice}</p>}
              <button disabled={loading}>{loading ? "Sending…" : "Send reset link"}</button>
              <button className={styles.textButton} type="button" onClick={() => { setRecoverySent(false); setError(""); setNotice(""); }}>
                Back to sign in
              </button>
            </form>
          )}
        </section>
      ) : (
        <section className={styles.inbox}>
          <div className={styles.inboxHeading}>
            <div>
              <p className={styles.eyebrow}>PRIVATE AREA</p>
              <h1>Messages <span>{messages.length}</span></h1>
              <p>Contact form submissions, newest first.</p>
            </div>
            <div className={styles.actions}>
              <button onClick={() => loadMessages(session.access_token)} disabled={loading}>Refresh</button>
              <button className={styles.secondary} onClick={handleLogout}>Sign out</button>
            </div>
          </div>
          {error && <p className={styles.error}>{error}</p>}
          {loading && messages.length === 0 ? (
            <p className={styles.empty}>Loading messages…</p>
          ) : messages.length === 0 ? (
            <p className={styles.empty}>No messages yet. New contact form submissions will appear here.</p>
          ) : (
            <div className={styles.list}>
              {messages.map((message) => (
                <article className={styles.message} key={message.id}>
                  <div className={styles.messageHeading}>
                    <h2>{message.name}</h2>
                    <time dateTime={message.created_at}>{new Date(message.created_at).toLocaleString()}</time>
                  </div>
                  <a href={`mailto:${message.email}`}>{message.email}</a>
                  <p>{message.message}</p>
                </article>
              ))}
            </div>
          )}
        </section>
      )}
    </main>
  );
}

export default Admin;
