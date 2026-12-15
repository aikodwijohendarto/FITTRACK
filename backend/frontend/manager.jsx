import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import './manager.css';

function Manager() {
  const [user, setUser] = useState(null);
  const [plans, setPlans] = useState([]);
  const [id, select] = useState('');
  const [mode, setMode] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, notify] = useState('');
  const registering = mode === 'Register';
  const selected = plans.find((p) => String(p.id) === id) || plans[0];

  function logout(message = '') {
    setUser(null);
    setAuthorization(null);
    editor.close();
    notice.textContent = '';
    notify(message);
  }
  useEffect(() => {
    onPlans = (plans, savedId) => {
      setPlans(plans);
      if (savedId) select(String(savedId));
    };
    onExpired = () => logout('Session expired. Please sign in again.');
    refresh().catch(() => notify('Could not load the catalogue.'));
  }, []);
  async function submit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setBusy(true);
    notify('');
    try {
      const result = await request(
        '/api/auth/' + (registering ? 'register' : 'login'),
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        },
      );
      if (registering) {
        setMode('Sign in');
        notify('Account created. Sign in to manage plans.');
      } else {
        setAuthorization(result.accessToken);
        const profile = await request('/api/auth/me');
        await refresh();
        setUser(profile);
        setMode('');
      }
    } catch (err) {
      setAuthorization(null);
      notify(err.message);
    } finally {
      setBusy(false);
    }
  }
  async function remove() {
    if (!window.confirm('Delete ' + selected.name + '?')) return;
    setBusy(true);
    try {
      await api('/' + selected.id, { method: 'DELETE' });
      await refresh();
      notice.textContent = selected.name + ' deleted.';
    } catch (err) {
      notify(err.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="manager" aria-label="Club management">
      <div className="manager-row">
        <strong>{user ? user.email : 'Club management'}</strong>
        {user ? (
          <>
            <button
              className="action"
              id="add-plan"
              onClick={() => openEditor(null)}
            >
              Add plan
            </button>
            <button className="manage-button" onClick={() => logout()}>
              Sign out
            </button>
          </>
        ) : (
          !mode && (
            <>
              <button
                className="action"
                onClick={() => {
                  setMode('Sign in');
                  notify('');
                }}
              >
                Sign in
              </button>
              <button
                className="manage-button"
                onClick={() => {
                  setMode('Register');
                  notify('');
                }}
              >
                Register
              </button>
            </>
          )
        )}
      </div>
      {mode && (
        <form key={mode} onSubmit={submit}>
          <label>
            Email
            <input
              type="email"
              name="email"
              autoFocus
              autoComplete="username"
              required
            />
          </label>
          <label>
            Password
            <input
              name="password"
              type="password"
              placeholder="At least 8 characters"
              autoComplete={registering ? 'new-password' : 'current-password'}
              minLength={8}
              required
            />
          </label>
          {registering && (
            <label>
              Manager invite
              <input
                name="invite"
                type="password"
                autoComplete="off"
                required
              />
            </label>
          )}
          <button className="action" disabled={busy}>
            {mode}
          </button>
          <button
            className="manage-button"
            type="button"
            disabled={busy}
            onClick={() => {
              setMode('');
              notify('');
            }}
          >
            Cancel
          </button>
        </form>
      )}
      {message && <p role="status">{message}</p>}
      {user && selected && (
        <div id="manage-plans">
          <label>
            Saved package{' '}
            <select
              id="managed-plan"
              value={selected.id}
              onChange={(e) => select(e.target.value)}
            >
              {plans.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.category} / {p.name}
                </option>
              ))}
            </select>
          </label>
          <button
            className="manage-button"
            disabled={busy}
            onClick={() => openEditor(selected)}
          >
            Edit
          </button>
          <button className="manage-button" disabled={busy} onClick={remove}>
            Delete
          </button>
        </div>
      )}
    </section>
  );
}
createRoot(document.getElementById('manager')).render(<Manager />);
