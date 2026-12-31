import { useState, type FormEvent } from 'react';
import { Eye, EyeOff, LockKeyhole } from 'lucide-react';
import './admin-login.css';

export function AdminLogin({ message = '' }: { message?: string }) {
  const [visible, setVisible] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(message);
  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (busy) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    setBusy(true); setError('');
    try {
      const response = await fetch('/api/admin-auth?action=login', { method: 'POST', credentials: 'same-origin', signal: AbortSignal.timeout(15000),
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'login', username: data.get('username'), password: data.get('password') }) });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(body.error || (response.status === 429 ? 'Too many attempts. Please try again in 15 minutes.' : 'Sign-in is temporarily unavailable.'));
      form.reset(); window.location.replace('/admin');
    } catch (reason) { setError(reason instanceof Error ? reason.message : 'Please check your connection and try again.'); setBusy(false); }
  }
  return <div className="admin-login">
    <aside className="admin-login-visual" aria-hidden="true">
      <img className="admin-login-scene" src="/campaign/perfume-atmosphere-hero.png" alt="" />
      <img className="admin-login-wordmark" src="/campaign/ulka-wordmark.svg" alt="" />
      <div className="admin-login-edition"><span>Beyond fashion.</span><span>Owner workspace</span></div>
    </aside>
    <div className="admin-login-side">
      <div className="admin-login-mobile-brand"><img src="/campaign/ulka-wordmark.svg" alt="ULKA" /></div>
      <form className="admin-login-form" onSubmit={signIn} aria-busy={busy}>
        <div className="admin-login-label"><LockKeyhole size={15} aria-hidden="true" /><span>Private workspace</span></div>
        <h1>Admin sign in.</h1>
        <p className="admin-login-intro">Manage the details behind ULKA.</p>
        <label className="admin-login-field" htmlFor="admin-username">Username<input id="admin-username" name="username" autoComplete="username" autoCapitalize="none" spellCheck={false} maxLength={128} required disabled={busy} /></label>
        <label className="admin-login-field" htmlFor="admin-password">Password<div className="admin-login-password"><input id="admin-password" name="password" type={visible ? 'text' : 'password'} autoComplete="current-password" maxLength={256} required disabled={busy} /><button type="button" onClick={() => setVisible(v => !v)} aria-label={visible ? 'Hide password' : 'Show password'} aria-pressed={visible}>{visible ? <EyeOff size={18} /> : <Eye size={18} />}</button></div></label>
        <div className="admin-login-error" role="alert">{error}</div>
        <button className="admin-login-submit" type="submit" disabled={busy}>{busy ? 'Signing in…' : 'Sign in to dashboard'}</button>
        <p className="admin-login-note">For the ULKA owner. Your session ends after one hour.</p>
      </form>
      <p className="admin-login-footer">ULKA · Administration</p>
    </div>
  </div>;
}
