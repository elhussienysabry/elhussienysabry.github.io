import React from 'react';
import { ArrowLeft, KeyRound, Loader2, LogOut } from 'lucide-react';
import { PageHeader, PageShell } from '@/components/layout/PageShell';
import { Link, navigate } from '@/lib/router';
import { ownerPassword, signInOwner, signOutOwner } from '@/lib/guestbook';

/**
 * Owner login for the guestbook. No account system: one password, checked by
 * the guestbook endpoint. The password stays in this tab's session storage, so
 * a new browser session asks for it again.
 */
export function LoginPage() {
  const [password, setPassword] = React.useState('');
  const [checking, setChecking] = React.useState(false);
  const [error, setError] = React.useState('');
  const [signedIn, setSignedIn] = React.useState(() => !!ownerPassword());
  const formId = React.useId();

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (checking) return;
    setError('');
    if (!password.trim()) {
      setError('Enter the owner password.');
      return;
    }
    setChecking(true);
    try {
      await signInOwner(password.trim());
      setPassword('');
      setSignedIn(true);
      navigate('/guestbook');
    } catch (problem) {
      setError(problem instanceof Error ? problem.message : 'The sign-in failed.');
    } finally {
      setChecking(false);
    }
  };

  const leave = () => {
    signOutOwner();
    setSignedIn(false);
    setError('');
  };

  return (
    <PageShell className="login-page">
      <PageHeader
        kicker="Owner · sign in"
        title={
          <>
            The board <em>key.</em>
          </>
        }
        lede="This page is for the owner. Sign in to edit or hide notes on the guestbook."
        meta={
          <>
            <b>One password</b>
            <br />
            Kept for this tab only
            <br />
            No account needed
          </>
        }
      />

      <section className="login-panel" aria-labelledby={`${formId}-title`}>
        <span className="guest-tape" aria-hidden="true" />
        <h2 id={`${formId}-title`} className="guest-kicker">
          {signedIn ? 'You are signed in.' : 'Enter the password'}
        </h2>

        {signedIn ? (
          <>
            <p className="login-copy">
              Owner tools are on the guestbook. Edit a note or hide it from the wall.
            </p>
            <div className="login-actions">
              <Link href="/guestbook" className="guest-submit login-link">
                Open the guestbook
              </Link>
              <button type="button" className="login-leave" onClick={leave}>
                <LogOut size={14} aria-hidden="true" />
                Sign out
              </button>
            </div>
          </>
        ) : (
          <form onSubmit={submit} noValidate>
            <label className="guest-field" htmlFor={`${formId}-password`}>
              <span>Owner password</span>
              <input
                id={`${formId}-password`}
                type="password"
                name="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
                placeholder="••••••••"
                aria-invalid={!!error}
                aria-describedby={`${formId}-error`}
              />
            </label>

            <div className="login-actions">
              <button type="submit" className="guest-submit" disabled={checking}>
                {checking ? (
                  <Loader2 size={15} className="guest-spin" aria-hidden="true" />
                ) : (
                  <KeyRound size={15} aria-hidden="true" />
                )}
                {checking ? 'Checking…' : 'Sign in'}
              </button>
              <Link href="/guestbook" className="login-back">
                <ArrowLeft size={14} aria-hidden="true" />
                Back to the board
              </Link>
            </div>

            <p className="guest-status" id={`${formId}-error`} role="status" aria-live="polite">
              {error}
            </p>
          </form>
        )}
      </section>
    </PageShell>
  );
}
