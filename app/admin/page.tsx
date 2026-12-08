"use client";

import { useEffect, useState } from "react";
import { LockKeyhole, Save, LogOut, Eye, FileJson, ShieldCheck } from "lucide-react";

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [json, setJson] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadContent() {
    const response = await fetch("/api/admin?action=content", { cache: "no-store" });
    if (!response.ok) throw new Error("Could not load website content.");
    setJson(JSON.stringify(await response.json(), null, 2));
  }
  useEffect(() => {
    fetch("/api/admin?action=me", { cache: "no-store" }).then(r => r.json()).then(async d => {
      if (d.authenticated) { setAuthenticated(true); await loadContent(); }
    }).catch(() => {});
  }, []);

  async function login(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setError("");
    try {
      const response = await fetch("/api/admin?action=login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Sign in failed.");
      setAuthenticated(true); setPassword(""); await loadContent();
    } catch (err) { setError(err instanceof Error ? err.message : "Sign in failed."); }
    finally { setBusy(false); }
  }
  async function save() {
    setBusy(true); setError(""); setMessage("");
    try {
      const parsed = JSON.parse(json);
      const response = await fetch("/api/admin?action=content", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(parsed) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not save content.");
      setMessage(data.message || "Saved.");
    } catch (err) { setError(err instanceof Error ? err.message : "Could not save."); }
    finally { setBusy(false); }
  }
  async function logout() {
    await fetch("/api/admin?action=logout", { method: "POST" });
    setAuthenticated(false); setJson(""); setMessage("");
  }

  return <main className="admin-shell">
    <header className="admin-header"><a href="/" className="admin-brand"><span className="admin-mark">✝</span><span><b>FBMMC</b><small>CONTENT STUDIO</small></span></a><a href="/" className="admin-back"><Eye size={16}/> View website</a></header>
    <section className="admin-main">
      <div className="admin-kicker"><ShieldCheck size={16}/> SECURE CHURCH CONTENT MANAGEMENT</div>
      <h1>{authenticated ? "Website content" : "Welcome back."}</h1>
      <p className="admin-lede">{authenticated ? "Update the public church website content. Changes are committed to the GitHub repository and trigger a Vercel deployment." : "Sign in to manage the public information displayed on the FBMMC Ikate website."}</p>
      {!authenticated ? <form className="login-panel" onSubmit={login}><label htmlFor="admin-password">Administrator password</label><div className="password-field"><LockKeyhole size={18}/><input id="admin-password" type="password" value={password} onChange={e => setPassword(e.target.value)} autoComplete="current-password" required placeholder="Enter your password"/></div><button className="admin-save" disabled={busy}>{busy ? "Signing in…" : "Sign in"} <LogOut size={16}/></button></form> :
        <div className="editor-panel"><div className="editor-toolbar"><span><FileJson size={17}/> content/site.json</span><button className="admin-logout" onClick={logout}><LogOut size={15}/> Sign out</button></div><label htmlFor="content-json">Website content (JSON)</label><textarea id="content-json" spellCheck={false} value={json} onChange={e => setJson(e.target.value)}/><div className="editor-hint">Keep the JSON valid. Do not publish private prayer requests, pastoral details or unverified bank information here.</div><button className="admin-save" onClick={save} disabled={busy}>{busy ? "Saving…" : "Save website content"} <Save size={16}/></button></div>}
      {error && <p className="admin-error" role="alert">{error}</p>}{message && <p className="admin-success" role="status">{message}</p>}
      <p className="admin-footnote">Content is versioned in GitHub. Never place passwords, access tokens or other secrets in the content file.</p>
    </section>
  </main>;
}
