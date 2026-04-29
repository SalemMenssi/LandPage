import { useEffect, useState } from "react";
import { api, setAuthToken } from "../api";

const emptyQuestion = {
  key: "",
  type: "select",
  order: 0,
  label: { fr: "", en: "", ar: "" },
  options: { fr: "", en: "", ar: "" },
  min: 1,
  max: 10,
  defaultValue: 5,
};

export function AdminPage() {
  const [questions, setQuestions] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [draft, setDraft] = useState(emptyQuestion);
  const [editingId, setEditingId] = useState("");
  const [activeTab, setActiveTab] = useState("questions");
  const [token, setToken] = useState(localStorage.getItem("adminToken") || "");
  const [login, setLogin] = useState({ username: "", password: "" });
  const [loginError, setLoginError] = useState("");
  const [saveError, setSaveError] = useState("");
  const [previewLang, setPreviewLang] = useState("fr");

  const load = () => api.get("/questions").then((res) => setQuestions(res.data));
  const loadSubmissions = () =>
    api.get("/answers").then((res) => setSubmissions(res.data));

  useEffect(() => {
    if (token) {
      setAuthToken(token);
      load();
      loadSubmissions();
    }
  }, [token]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError("");
    try {
      const res = await api.post("/auth/login", login);
      localStorage.setItem("adminToken", res.data.token);
      setToken(res.data.token);
      setAuthToken(res.data.token);
    } catch (_error) {
      setLoginError("Invalid credentials");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    setToken("");
    setAuthToken("");
  };

  const submit = async (e) => {
    e.preventDefault();
    setSaveError("");
    const generatedKey = slugify(draft.label.fr);
    const usedKeys = new Set(
      questions
        .filter((q) => q._id !== editingId)
        .map((q) => q.key)
    );
    const finalKey = makeUniqueKey(generatedKey, usedKeys);

    const autoOrder = editingId
      ? Number(draft.order) || 1
      : getNextOrder(questions);

    const payload = {
      ...draft,
      key: finalKey,
      options: {
        fr: draft.options.fr.split(",").map((v) => v.trim()).filter(Boolean),
        en: draft.options.en.split(",").map((v) => v.trim()).filter(Boolean),
        ar: draft.options.ar.split(",").map((v) => v.trim()).filter(Boolean),
      },
      order: autoOrder,
      min: Number(draft.min),
      max: Number(draft.max),
      defaultValue: Number(draft.defaultValue),
    };
    try {
      if (editingId) await api.put(`/questions/${editingId}`, payload);
      else await api.post("/questions", payload);
      setDraft(emptyQuestion);
      setEditingId("");
      load();
    } catch (_error) {
      setSaveError("Could not save question. Check inputs and try again.");
    }
  };

  if (!token) {
    return (
      <div className="admin-login-page">
        <div className="admin-login-card">
          <p className="admin-login-kicker">Protected admin area</p>
          <h2>Welcome back</h2>
          <p className="admin-subtitle">Sign in to manage questions and view all form submissions</p>
          <form className="admin-form admin-login-form" onSubmit={handleLogin}>
            <input
              placeholder="username"
              value={login.username}
              onChange={(e) => setLogin((p) => ({ ...p, username: e.target.value }))}
              required
            />
            <input
              type="password"
              placeholder="password"
              value={login.password}
              onChange={(e) => setLogin((p) => ({ ...p, password: e.target.value }))}
              required
            />
            {loginError ? <p className="error-text">{loginError}</p> : null}
            <button className="cta-btn-orange" type="submit">Login to Admin</button>
          </form>
        </div>
      </div>
    );
  }

  const edit = (q) => {
    setEditingId(q._id);
    setDraft({
      ...q,
      options: {
        fr: (q.options?.fr || []).join(", "),
        en: (q.options?.en || []).join(", "),
        ar: (q.options?.ar || []).join(", "),
      },
    });
  };

  const currentPreviewLabel =
    draft.label?.[previewLang] || draft.label?.fr || "Question preview";
  const previewKey = slugify(draft.label.fr) || "question_key";
  const previewOrder = editingId ? Number(draft.order) || 1 : getNextOrder(questions);
  const currentPreviewOptions =
    draft.options?.[previewLang]
      ?.split(",")
      .map((v) => v.trim())
      .filter(Boolean) || [];

  return (
    <div className="admin-page">
      <div className="admin-top">
        <div>
          <h2>Admin Question Manager</h2>
          <p className="admin-subtitle">Create questions and review all form submissions</p>
        </div>
        <button onClick={handleLogout}>Logout</button>
      </div>
      <div className="admin-tabs">
        <button
          className={activeTab === "questions" ? "active" : ""}
          onClick={() => setActiveTab("questions")}
        >
          Questions
        </button>
        <button
          className={activeTab === "submissions" ? "active" : ""}
          onClick={() => {
            setActiveTab("submissions");
            loadSubmissions();
          }}
        >
          Submissions
        </button>
      </div>

      {activeTab === "questions" ? (
        <>
          <div className="admin-layout">
            <form className="admin-form" onSubmit={submit}>
              <div className="readonly-key">
                <span>Auto key</span>
                <code>{previewKey}</code>
              </div>
              <div className="readonly-key">
                <span>Auto order</span>
                <code>{previewOrder}</code>
              </div>
              <select value={draft.type} onChange={(e) => setDraft((p) => ({ ...p, type: e.target.value }))}>
                <option value="select">select</option>
                <option value="range">range</option>
              </select>
              <input placeholder="label fr" value={draft.label.fr} onChange={(e) => setDraft((p) => ({ ...p, label: { ...p.label, fr: e.target.value } }))} required />
              <input placeholder="label en" value={draft.label.en} onChange={(e) => setDraft((p) => ({ ...p, label: { ...p.label, en: e.target.value } }))} required />
              <input placeholder="label ar" value={draft.label.ar} onChange={(e) => setDraft((p) => ({ ...p, label: { ...p.label, ar: e.target.value } }))} required />
              {draft.type === "select" ? (
                <>
                  <input placeholder="options fr comma separated" value={draft.options.fr} onChange={(e) => setDraft((p) => ({ ...p, options: { ...p.options, fr: e.target.value } }))} required />
                  <input placeholder="options en comma separated" value={draft.options.en} onChange={(e) => setDraft((p) => ({ ...p, options: { ...p.options, en: e.target.value } }))} required />
                  <input placeholder="options ar comma separated" value={draft.options.ar} onChange={(e) => setDraft((p) => ({ ...p, options: { ...p.options, ar: e.target.value } }))} required />
                </>
              ) : null}
              {draft.type === "range" ? (
                <div className="admin-grid">
                  <input type="number" placeholder="min" value={draft.min} onChange={(e) => setDraft((p) => ({ ...p, min: e.target.value }))} />
                  <input type="number" placeholder="max" value={draft.max} onChange={(e) => setDraft((p) => ({ ...p, max: e.target.value }))} />
                  <input type="number" placeholder="defaultValue" value={draft.defaultValue} onChange={(e) => setDraft((p) => ({ ...p, defaultValue: e.target.value }))} />
                </div>
              ) : null}
              {saveError ? <p className="error-text">{saveError}</p> : null}
              <button className="cta-btn-orange" type="submit">{editingId ? "Update question" : "Add question"}</button>
            </form>

            <aside className="preview-panel">
              <div className="preview-top">
                <h3>Live Preview</h3>
                <div className="preview-lang">
                  {["fr", "en", "ar"].map((lng) => (
                    <button
                      type="button"
                      key={lng}
                      className={previewLang === lng ? "active" : ""}
                      onClick={() => setPreviewLang(lng)}
                    >
                      {lng.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
              <div className="q-group">
                <div className="preview-meta">
                  <span>#{previewOrder}</span>
                  <span>{previewKey}</span>
                  <span>{draft.type}</span>
                </div>
                <label>{currentPreviewLabel}</label>
                {draft.type === "range" ? (
                  <input type="range" min={Number(draft.min) || 1} max={Number(draft.max) || 10} defaultValue={Number(draft.defaultValue) || 5} readOnly />
                ) : (
                  <>
                    <select disabled>
                      <option>Select</option>
                      {currentPreviewOptions.map((opt) => (
                        <option key={opt}>{opt}</option>
                      ))}
                    </select>
                    <div className="preview-options">
                      {currentPreviewOptions.map((opt) => (
                        <span key={opt}>{opt}</span>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </aside>
          </div>

          <div className="question-list">
            {questions.map((q) => (
              <div className="q-card" key={q._id}>
                <strong>{q.key}</strong>
                <p>{q.label?.fr}</p>
                <div className="admin-actions">
                  <button onClick={() => edit(q)}>Preview / Edit</button>
                  <button onClick={async () => { await api.delete(`/questions/${q._id}`); load(); }}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="submissions-list">
          {submissions.length === 0 ? (
            <div className="q-card">No submissions yet.</div>
          ) : (
            submissions.map((item) => (
              <div className="q-card" key={item._id}>
                <div className="submission-top">
                  <strong>{item.firstName}</strong>
                  <span>{new Date(item.createdAt).toLocaleString()}</span>
                </div>
                <p>{item.email}</p>
                <p><strong>Level:</strong> {item.level}</p>
                <p><strong>Language:</strong> {item.language}</p>
                <div className="submission-answers">
                  {Object.entries(item.answers || {}).map(([key, value]) => (
                    <div key={key} className="submission-answer-row">
                      <span>{key}</span>
                      <strong>{String(value)}</strong>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

function slugify(text) {
  const base = (text || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
  return base || "question_key";
}

function makeUniqueKey(base, usedKeys) {
  if (!usedKeys.has(base)) return base;
  let index = 2;
  let candidate = `${base}_${index}`;
  while (usedKeys.has(candidate)) {
    index += 1;
    candidate = `${base}_${index}`;
  }
  return candidate;
}

function getNextOrder(questionList) {
  const maxOrder = questionList.reduce(
    (max, item) => Math.max(max, Number(item.order) || 0),
    0
  );
  return maxOrder + 1;
}
