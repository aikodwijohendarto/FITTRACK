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

  const [aiOpen, setAiOpen] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [aiBusy, setAiBusy] = useState(false);
  const [aiError, setAiError] = useState('');
  const [draft, setDraft] = useState(null);
  const [draftMeta, setDraftMeta] = useState(null);
  const [savingDraft, setSavingDraft] = useState(false);
  const [saveError, setSaveError] = useState('');

  const registering = mode === 'Register';
  const selected = plans.find((p) => String(p.id) === id) || plans[0];

  function resetAiState() {
    setAiOpen(false);
    setPrompt('');
    setAiBusy(false);
    setAiError('');
    setDraft(null);
    setDraftMeta(null);
    setSavingDraft(false);
    setSaveError('');
  }

  function logout(msg = '') {
    setUser(null);
    setAuthorization(null);
    editor.close();
    notice.textContent = '';
    resetAiState();
    notify(msg);
  }

  useEffect(() => {
    onPlans = (nextPlans, savedId) => {
      setPlans(nextPlans);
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

  async function generateDraft(e) {
    e.preventDefault();
    const trimmed = prompt.trim();
    if (trimmed.length < 10) {
      setAiError('Enter at least 10 characters to describe the plan.');
      return;
    }

    setAiBusy(true);
    setAiError('');
    setSaveError('');
    setDraft(null);
    setDraftMeta(null);

    try {
      const result = await request('/api/ai/plan-draft', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: trimmed }),
      });

      setDraft({
        name: result.draft.name,
        category: result.draft.category,
        price: String(result.draft.price),
        durationDays: String(result.draft.durationDays),
        benefitsText: result.draft.benefits.join('\n'),
        active: Boolean(result.draft.active),
      });
      setDraftMeta({
        usedFallback: Boolean(result.usedFallback),
        fallbackFields: Array.isArray(result.fallbackFields)
          ? result.fallbackFields
          : [],
        provider: result.provider,
        model: result.model,
      });
    } catch (err) {
      setAiError(err.message || 'Could not generate a plan draft.');
    } finally {
      setAiBusy(false);
    }
  }

  async function saveDraft(e) {
    e.preventDefault();
    if (!draft || savingDraft) return;

    const benefits = draft.benefitsText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    if (benefits.length === 0) {
      setSaveError('Add at least one included benefit before saving.');
      return;
    }

    const payload = {
      name: draft.name.trim(),
      category: draft.category,
      price: Number.parseInt(draft.price, 10),
      durationDays: Number.parseInt(draft.durationDays, 10),
      benefits,
      active: Boolean(draft.active),
    };

    setSavingDraft(true);
    setSaveError('');
    try {
      const saved = await api('', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const tab = document.querySelector('#plan-' + payload.category);
      if (tab) tab.checked = true;
      await refresh(saved.id);
      notice.textContent =
        payload.name + ' saved to the catalogue after manager confirmation.';
      setDraft(null);
      setDraftMeta(null);
      setPrompt('');
    } catch (err) {
      setSaveError(err.message || 'Could not save the plan.');
    } finally {
      setSavingDraft(false);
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
              type="button"
              onClick={() => openEditor(null)}
            >
              Add plan
            </button>
            <button
              className="manage-button"
              id="toggle-ai-draft"
              type="button"
              aria-expanded={aiOpen}
              aria-controls="ai-draft-panel"
              onClick={() => {
                setAiOpen((open) => !open);
                setAiError('');
                setSaveError('');
              }}
            >
              {aiOpen ? 'Close AI draft' : 'AI draft assistant'}
            </button>
            <button
              className="manage-button"
              type="button"
              onClick={() => logout()}
            >
              Sign out
            </button>
          </>
        ) : (
          !mode && (
            <>
              <button
                className="action"
                type="button"
                onClick={() => {
                  setMode('Sign in');
                  notify('');
                }}
              >
                Sign in
              </button>
              <button
                className="manage-button"
                type="button"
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

      {user && aiOpen && (
        <div className="ai-panel" id="ai-draft-panel">
          <div className="ai-panel-head">
            <h3>AI plan draft assistant</h3>
            <p>
              Enter a brief description of a membership package. The AI prepares
              an unsaved draft for you to review and confirm before saving to
              PostgreSQL.
            </p>
          </div>

          <form className="ai-prompt-form" onSubmit={generateDraft}>
            <label htmlFor="ai-prompt">
              Package brief (10 to 500 characters)
              <textarea
                id="ai-prompt"
                name="prompt"
                rows={3}
                minLength={10}
                maxLength={500}
                value={prompt}
                disabled={aiBusy}
                placeholder="Describe target member, duration, price in IDR, and included benefits..."
                onChange={(e) => setPrompt(e.target.value)}
                required
              />
            </label>
            <div className="ai-prompt-actions">
              <span className="ai-counter" aria-live="polite">
                {prompt.trim().length} / 500 characters
              </span>
              <button
                className="action"
                id="generate-ai-draft"
                type="submit"
                disabled={aiBusy}
              >
                {aiBusy ? 'Generating draft...' : 'Generate draft'}
              </button>
            </div>
          </form>

          {aiError && (
            <p className="ai-alert" role="alert">
              {aiError}
            </p>
          )}

          {draft && draftMeta && (
            <form className="ai-draft-form" onSubmit={saveDraft}>
              <div className="ai-draft-banner" role="status">
                <strong>Draft ready for review (not saved yet).</strong>
                <span>
                  Check or edit all fields below, then click Save draft to
                  catalogue to store this package in PostgreSQL.
                </span>
                <small className="ai-source">
                  Provider: {draftMeta.provider} ({draftMeta.model})
                </small>
              </div>

              {draftMeta.usedFallback && (
                <p className="ai-fallback-note" role="status">
                  Output normalized by backend: unexpected or invalid model
                  values were replaced with safe defaults for:{' '}
                  {draftMeta.fallbackFields.join(', ')}.
                </p>
              )}

              <div className="ai-draft-grid">
                <label htmlFor="draft-name">
                  Package name
                  <input
                    id="draft-name"
                    type="text"
                    minLength={2}
                    maxLength={64}
                    required
                    value={draft.name}
                    disabled={savingDraft}
                    onChange={(e) =>
                      setDraft({ ...draft, name: e.target.value })
                    }
                  />
                </label>

                <label htmlFor="draft-category">
                  Category
                  <select
                    id="draft-category"
                    value={draft.category}
                    disabled={savingDraft}
                    onChange={(e) =>
                      setDraft({ ...draft, category: e.target.value })
                    }
                  >
                    <option value="regular">Regular</option>
                    <option value="coaching">Coaching</option>
                    <option value="student">Student</option>
                  </select>
                </label>

                <label htmlFor="draft-price">
                  Price (IDR)
                  <input
                    id="draft-price"
                    type="number"
                    min={1}
                    max={1000000000}
                    step={1}
                    required
                    value={draft.price}
                    disabled={savingDraft}
                    onChange={(e) =>
                      setDraft({ ...draft, price: e.target.value })
                    }
                  />
                </label>

                <label htmlFor="draft-duration">
                  Duration (days)
                  <input
                    id="draft-duration"
                    type="number"
                    min={1}
                    max={3650}
                    step={1}
                    required
                    value={draft.durationDays}
                    disabled={savingDraft}
                    onChange={(e) =>
                      setDraft({ ...draft, durationDays: e.target.value })
                    }
                  />
                </label>
              </div>

              <label htmlFor="draft-benefits">
                Included benefits (one per line)
                <textarea
                  id="draft-benefits"
                  rows={3}
                  required
                  value={draft.benefitsText}
                  disabled={savingDraft}
                  onChange={(e) =>
                    setDraft({ ...draft, benefitsText: e.target.value })
                  }
                />
              </label>

              <label className="ai-checkbox" htmlFor="draft-active">
                <input
                  id="draft-active"
                  type="checkbox"
                  checked={draft.active}
                  disabled={savingDraft}
                  onChange={(e) =>
                    setDraft({ ...draft, active: e.target.checked })
                  }
                />
                <span>Show package as active in the public catalogue</span>
              </label>

              {saveError && (
                <p className="ai-alert" role="alert">
                  {saveError}
                </p>
              )}

              <div className="ai-draft-actions">
                <button
                  className="action"
                  id="confirm-ai-draft"
                  type="submit"
                  disabled={savingDraft}
                >
                  {savingDraft
                    ? 'Saving to catalogue...'
                    : 'Save draft to catalogue'}
                </button>
                <button
                  className="manage-button"
                  id="discard-ai-draft"
                  type="button"
                  disabled={savingDraft}
                  onClick={() => {
                    setDraft(null);
                    setDraftMeta(null);
                    setSaveError('');
                  }}
                >
                  Discard draft
                </button>
              </div>
            </form>
          )}
        </div>
      )}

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
            type="button"
            disabled={busy}
            onClick={() => openEditor(selected)}
          >
            Edit
          </button>
          <button
            className="manage-button"
            type="button"
            disabled={busy}
            onClick={remove}
          >
            Delete
          </button>
        </div>
      )}
    </section>
  );
}

createRoot(document.getElementById('manager')).render(<Manager />);
