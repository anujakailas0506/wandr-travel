import { useState, useEffect, useRef } from "react";

const GOOGLE_MAPS_API_KEY = "AIzaSyD-your-key-here"; // Replace with actual key

// ─── Styles ────────────────────────────────────────────────────────────────
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #0a0f1e;
    --surface: #111827;
    --card: #1a2236;
    --border: rgba(255,255,255,0.08);
    --accent: #f59e0b;
    --accent2: #06b6d4;
    --text: #f1f5f9;
    --muted: #94a3b8;
    --success: #10b981;
    --danger: #ef4444;
    --gradient: linear-gradient(135deg, #f59e0b 0%, #ef4444 50%, #8b5cf6 100%);
  }

  body { background: var(--bg); color: var(--text); font-family: 'DM Sans', sans-serif; }

  .app { min-height: 100vh; background: var(--bg); }

  /* ── Auth Screen ── */
  .auth-screen {
    min-height: 100vh;
    display: flex;
    position: relative;
    overflow: hidden;
  }
  .auth-bg {
    position: absolute; inset: 0;
    background: radial-gradient(ellipse at 20% 50%, rgba(245,158,11,0.15) 0%, transparent 60%),
                radial-gradient(ellipse at 80% 20%, rgba(6,182,212,0.12) 0%, transparent 50%),
                radial-gradient(ellipse at 60% 80%, rgba(139,92,246,0.1) 0%, transparent 50%),
                #0a0f1e;
  }
  .auth-left {
    flex: 1; display: flex; flex-direction: column; justify-content: center;
    padding: 60px; position: relative; z-index: 1;
  }
  .auth-right {
    width: 480px; display: flex; align-items: center; justify-content: center;
    padding: 40px; position: relative; z-index: 1;
  }
  .auth-tagline {
    font-family: 'Playfair Display', serif;
    font-size: 64px; font-weight: 700; line-height: 1.1;
    background: var(--gradient); -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    margin-bottom: 24px;
  }
  .auth-sub { font-size: 18px; color: var(--muted); max-width: 420px; line-height: 1.7; }
  .auth-features { margin-top: 48px; display: flex; flex-direction: column; gap: 16px; }
  .auth-feature {
    display: flex; align-items: center; gap: 12px;
    font-size: 15px; color: var(--muted);
  }
  .auth-feature-dot {
    width: 8px; height: 8px; border-radius: 50%;
    background: var(--gradient); flex-shrink: 0;
  }

  .auth-card {
    background: var(--card); border: 1px solid var(--border);
    border-radius: 20px; padding: 40px; width: 100%;
  }
  .auth-card h2 {
    font-family: 'Playfair Display', serif;
    font-size: 28px; font-weight: 600; margin-bottom: 8px;
  }
  .auth-card p { color: var(--muted); margin-bottom: 32px; font-size: 14px; }

  .form-group { margin-bottom: 20px; }
  .form-group label { display: block; font-size: 13px; font-weight: 500; color: var(--muted); margin-bottom: 8px; letter-spacing: 0.05em; text-transform: uppercase; }
  .form-group input {
    width: 100%; background: var(--surface); border: 1px solid var(--border);
    border-radius: 10px; padding: 12px 16px; color: var(--text);
    font-size: 15px; font-family: 'DM Sans', sans-serif;
    transition: border-color 0.2s;
    outline: none;
  }
  .form-group input:focus { border-color: var(--accent); }

  .btn-primary {
    width: 100%; padding: 14px; border-radius: 10px; border: none;
    background: var(--gradient); color: #fff; font-size: 15px; font-weight: 600;
    cursor: pointer; transition: opacity 0.2s, transform 0.1s;
    font-family: 'DM Sans', sans-serif;
  }
  .btn-primary:hover { opacity: 0.9; }
  .btn-primary:active { transform: scale(0.98); }
  .btn-primary:disabled { opacity: 0.5; cursor: not-allowed; }

  .auth-toggle { text-align: center; margin-top: 20px; font-size: 14px; color: var(--muted); }
  .auth-toggle span { color: var(--accent); cursor: pointer; font-weight: 500; }

  /* ── Dashboard / Plan Form ── */
  .dashboard { min-height: 100vh; display: flex; flex-direction: column; }

  .topbar {
    background: var(--surface); border-bottom: 1px solid var(--border);
    padding: 16px 32px; display: flex; align-items: center; justify-content: space-between;
    position: sticky; top: 0; z-index: 100;
  }
  .topbar-logo {
    font-family: 'Playfair Display', serif; font-size: 22px; font-weight: 700;
    background: var(--gradient); -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  }
  .topbar-user { display: flex; align-items: center; gap: 12px; }
  .avatar {
    width: 36px; height: 36px; border-radius: 50%;
    background: var(--gradient); display: flex; align-items: center;
    justify-content: center; font-weight: 700; font-size: 14px; color: #fff;
  }
  .btn-logout {
    background: transparent; border: 1px solid var(--border); color: var(--muted);
    padding: 8px 16px; border-radius: 8px; cursor: pointer; font-size: 13px;
    font-family: 'DM Sans', sans-serif; transition: all 0.2s;
  }
  .btn-logout:hover { border-color: var(--danger); color: var(--danger); }

  .plan-container { flex: 1; padding: 40px 32px; max-width: 1200px; margin: 0 auto; width: 100%; }

  .plan-header { margin-bottom: 40px; }
  .plan-header h1 {
    font-family: 'Playfair Display', serif; font-size: 40px; font-weight: 700;
    background: var(--gradient); -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    margin-bottom: 8px;
  }
  .plan-header p { color: var(--muted); font-size: 16px; }

  .plan-form-card {
    background: var(--card); border: 1px solid var(--border);
    border-radius: 20px; padding: 40px; margin-bottom: 40px;
  }
  .plan-form-card h2 { font-size: 20px; font-weight: 600; margin-bottom: 24px; }

  .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
  .form-full { grid-column: 1 / -1; }

  select {
    width: 100%; background: var(--surface); border: 1px solid var(--border);
    border-radius: 10px; padding: 12px 16px; color: var(--text);
    font-size: 15px; font-family: 'DM Sans', sans-serif;
    outline: none; cursor: pointer;
    -webkit-appearance: none;
  }
  select:focus { border-color: var(--accent); }

  .interests-grid { display: flex; flex-wrap: wrap; gap: 10px; }
  .interest-tag {
    padding: 8px 16px; border-radius: 20px; border: 1px solid var(--border);
    background: var(--surface); cursor: pointer; font-size: 13px; font-weight: 500;
    transition: all 0.2s; color: var(--muted);
  }
  .interest-tag.active {
    background: rgba(245,158,11,0.15); border-color: var(--accent); color: var(--accent);
  }

  /* ── Trip Result ── */
  .trip-result { animation: fadeIn 0.5s ease; }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }

  .trip-hero {
    background: var(--card); border: 1px solid var(--border); border-radius: 20px;
    padding: 40px; margin-bottom: 24px; position: relative; overflow: hidden;
  }
  .trip-hero::before {
    content: ''; position: absolute; inset: 0;
    background: radial-gradient(ellipse at top right, rgba(245,158,11,0.1), transparent 60%);
  }
  .trip-hero-content { position: relative; z-index: 1; }
  .trip-title {
    font-family: 'Playfair Display', serif; font-size: 36px; font-weight: 700;
    margin-bottom: 8px;
  }
  .trip-meta { display: flex; flex-wrap: wrap; gap: 16px; margin-top: 16px; }
  .trip-badge {
    display: flex; align-items: center; gap: 8px;
    background: rgba(255,255,255,0.05); border: 1px solid var(--border);
    padding: 8px 16px; border-radius: 20px; font-size: 14px;
  }
  .trip-badge-icon { font-size: 16px; }

  .tabs { display: flex; gap: 4px; margin-bottom: 24px; background: var(--card); padding: 6px; border-radius: 12px; border: 1px solid var(--border); }
  .tab {
    flex: 1; padding: 10px 16px; border-radius: 8px; border: none;
    background: transparent; color: var(--muted); cursor: pointer;
    font-size: 14px; font-weight: 500; font-family: 'DM Sans', sans-serif;
    transition: all 0.2s;
  }
  .tab.active { background: var(--surface); color: var(--text); }

  .day-card {
    background: var(--card); border: 1px solid var(--border); border-radius: 16px;
    padding: 28px; margin-bottom: 20px;
  }
  .day-header { display: flex; align-items: center; gap: 16px; margin-bottom: 24px; }
  .day-number {
    width: 44px; height: 44px; border-radius: 50%; background: var(--gradient);
    display: flex; align-items: center; justify-content: center;
    font-weight: 700; font-size: 16px; color: #fff; flex-shrink: 0;
  }
  .day-title { font-size: 18px; font-weight: 600; }
  .day-subtitle { font-size: 13px; color: var(--muted); margin-top: 2px; }

  .timeline { position: relative; padding-left: 24px; }
  .timeline::before {
    content: ''; position: absolute; left: 6px; top: 8px; bottom: 8px;
    width: 2px; background: linear-gradient(to bottom, var(--accent), var(--accent2), transparent);
    border-radius: 2px;
  }
  .timeline-item { position: relative; margin-bottom: 20px; }
  .timeline-dot {
    position: absolute; left: -21px; top: 4px;
    width: 12px; height: 12px; border-radius: 50%; border: 2px solid var(--accent);
    background: var(--bg);
  }
  .timeline-time { font-size: 11px; color: var(--accent); font-weight: 600; letter-spacing: 0.08em; margin-bottom: 4px; }
  .timeline-content { background: var(--surface); border-radius: 12px; padding: 16px; border: 1px solid var(--border); }
  .timeline-title { font-size: 15px; font-weight: 600; margin-bottom: 6px; }
  .timeline-desc { font-size: 13px; color: var(--muted); line-height: 1.6; }
  .timeline-tags { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }
  .timeline-tag {
    font-size: 11px; padding: 3px 10px; border-radius: 12px;
    background: rgba(6,182,212,0.12); color: var(--accent2); border: 1px solid rgba(6,182,212,0.2);
  }
  .timeline-tag.food { background: rgba(245,158,11,0.12); color: var(--accent); border-color: rgba(245,158,11,0.2); }
  .timeline-tag.transport { background: rgba(16,185,129,0.12); color: var(--success); border-color: rgba(16,185,129,0.2); }

  .map-btn {
    display: inline-flex; align-items: center; gap: 6px;
    margin-top: 10px; padding: 6px 12px; border-radius: 8px;
    background: rgba(245,158,11,0.12); color: var(--accent);
    border: 1px solid rgba(245,158,11,0.25); font-size: 12px; font-weight: 500;
    cursor: pointer; text-decoration: none; transition: all 0.2s;
  }
  .map-btn:hover { background: rgba(245,158,11,0.2); }

  .transport-card {
    background: var(--card); border: 1px solid var(--border); border-radius: 16px;
    padding: 28px; margin-bottom: 20px;
  }
  .transport-options { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; margin-top: 20px; }
  .transport-option {
    background: var(--surface); border-radius: 12px; padding: 20px;
    border: 1px solid var(--border); text-align: center;
  }
  .transport-icon { font-size: 32px; margin-bottom: 12px; }
  .transport-name { font-size: 16px; font-weight: 600; margin-bottom: 6px; }
  .transport-detail { font-size: 13px; color: var(--muted); }

  .hotel-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px; }
  .hotel-card {
    background: var(--surface); border: 1px solid var(--border); border-radius: 14px;
    padding: 20px; position: relative;
  }
  .hotel-badge-top {
    position: absolute; top: 12px; right: 12px; font-size: 11px; font-weight: 600;
    padding: 4px 10px; border-radius: 8px;
  }
  .hotel-badge-top.rec { background: rgba(245,158,11,0.15); color: var(--accent); }
  .hotel-name { font-size: 16px; font-weight: 600; margin-bottom: 6px; }
  .hotel-stars { color: var(--accent); font-size: 14px; margin-bottom: 8px; }
  .hotel-price { font-size: 20px; font-weight: 700; color: var(--success); }
  .hotel-price span { font-size: 13px; font-weight: 400; color: var(--muted); }
  .hotel-amenities { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 12px; }
  .hotel-amenity {
    font-size: 11px; padding: 3px 8px; border-radius: 8px;
    background: var(--card); color: var(--muted); border: 1px solid var(--border);
  }

  .budget-breakdown {
    background: var(--card); border: 1px solid var(--border); border-radius: 16px; padding: 28px;
  }
  .budget-row {
    display: flex; justify-content: space-between; align-items: center;
    padding: 12px 0; border-bottom: 1px solid var(--border); font-size: 15px;
  }
  .budget-row:last-child { border-bottom: none; font-weight: 700; font-size: 17px; color: var(--accent); }
  .budget-label { color: var(--muted); }

  .loading-overlay {
    position: fixed; inset: 0; background: rgba(10,15,30,0.9);
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    z-index: 1000; backdrop-filter: blur(8px);
  }
  .loading-spinner {
    width: 60px; height: 60px; border-radius: 50%;
    border: 3px solid var(--border);
    border-top-color: var(--accent);
    animation: spin 0.8s linear infinite; margin-bottom: 24px;
  }
  @keyframes spin { to { transform: rotate(360deg); } }
  .loading-text { font-size: 18px; font-weight: 500; color: var(--muted); }
  .loading-sub { font-size: 14px; color: var(--muted); margin-top: 8px; opacity: 0.6; }

  .error-msg { background: rgba(239,68,68,0.1); border: 1px solid rgba(239,68,68,0.3); color: #fca5a5; border-radius: 10px; padding: 12px 16px; font-size: 14px; margin-bottom: 16px; }

  .map-embed { border-radius: 14px; overflow: hidden; border: 1px solid var(--border); margin-top: 12px; height: 300px; width: 100%; }
  .map-embed iframe { width: 100%; height: 100%; border: none; }

  @media (max-width: 768px) {
    .auth-left { display: none; }
    .auth-right { width: 100%; }
    .form-grid { grid-template-columns: 1fr; }
    .auth-tagline { font-size: 40px; }
  }
`;

// ─── Utility ────────────────────────────────────────────────────────────────
const initials = (name) => name.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2);

// ─── Auth Screen ─────────────────────────────────────────────────────────────
function AuthScreen({ onLogin }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const handle = () => {
    if (!form.email || !form.password) { setError("Please fill all fields."); return; }
    if (mode === "register" && !form.name) { setError("Enter your name."); return; }
    const name = mode === "register" ? form.name : (form.email.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, c => c.toUpperCase()));
    onLogin({ name, email: form.email });
  };

  return (
    <div className="auth-screen">
      <div className="auth-bg" />
      <div className="auth-left">
        <div className="auth-tagline">Plan.<br/>Explore.<br/>Remember.</div>
        <p className="auth-sub">Your AI-powered travel companion that creates personalized itineraries with maps, hotels, cafés, and transport — all in seconds.</p>
        <div className="auth-features">
          {["Day-by-day AI itinerary planning", "Google Maps integration for every stop", "Budget tracking & hotel recommendations", "Transport routes from home to destination"].map(f => (
            <div className="auth-feature" key={f}><div className="auth-feature-dot" />{f}</div>
          ))}
        </div>
      </div>
      <div className="auth-right">
        <div className="auth-card">
          <h2>{mode === "login" ? "Welcome back" : "Create account"}</h2>
          <p>{mode === "login" ? "Sign in to plan your next adventure" : "Start planning your dream trip today"}</p>
          {error && <div className="error-msg">{error}</div>}
          {mode === "register" && (
            <div className="form-group">
              <label>Full Name</label>
              <input placeholder="John Doe" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            </div>
          )}
          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="you@example.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" placeholder="••••••••" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} onKeyDown={e => e.key === "Enter" && handle()} />
          </div>
          <button className="btn-primary" onClick={handle}>{mode === "login" ? "Sign In" : "Create Account"}</button>
          <div className="auth-toggle">
            {mode === "login" ? <>Don't have an account? <span onClick={() => { setMode("register"); setError(""); }}>Sign up</span></> : <>Already have an account? <span onClick={() => { setMode("login"); setError(""); }}>Sign in</span></>}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Plan Form ───────────────────────────────────────────────────────────────
const INTERESTS = ["Heritage & History", "Nature & Trekking", "Beaches", "Food & Street Food", "Shopping", "Nightlife", "Art & Culture", "Adventure Sports", "Spiritual / Temples", "Wildlife"];

function PlanForm({ user, onGenerate }) {
  const [form, setForm] = useState({ destination: "", days: "3", budget: "", currency: "INR", interests: [], travelers: "1", accommodation: "mid-range" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const toggleInterest = (i) => setForm(f => ({ ...f, interests: f.interests.includes(i) ? f.interests.filter(x => x !== i) : [...f.interests, i] }));

  const generate = async () => {
    if (!form.destination || !form.budget) { setError("Please fill in destination and budget."); return; }
    setError(""); setLoading(true);
    try { await onGenerate(form); }
    catch (e) { setError(e.message || "Failed to generate plan."); }
    finally { setLoading(false); }
  };

  return (
    <>
      {loading && (
        <div className="loading-overlay">
          <div className="loading-spinner" />
          <div className="loading-text">Planning your perfect trip...</div>
          <div className="loading-sub">AI is crafting your personalized itinerary</div>
        </div>
      )}
      <div className="plan-form-card">
        <h2>✈️ Tell us about your trip</h2>
        {error && <div className="error-msg">{error}</div>}
        <div className="form-grid">
          <div className="form-group">
            <label>Destination</label>
            <input placeholder="e.g. Goa, India" value={form.destination} onChange={e => setForm({ ...form, destination: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Number of Days</label>
            <select value={form.days} onChange={e => setForm({ ...form, days: e.target.value })}>
              {[1,2,3,4,5,6,7,10,14].map(d => <option key={d} value={d}>{d} {d === 1 ? "day" : "days"}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label>Total Budget</label>
            <input type="number" placeholder="e.g. 15000" value={form.budget} onChange={e => setForm({ ...form, budget: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Currency</label>
            <select value={form.currency} onChange={e => setForm({ ...form, currency: e.target.value })}>
              {["INR","USD","EUR","GBP","AED","SGD"].map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label>Number of Travelers</label>
            <select value={form.travelers} onChange={e => setForm({ ...form, travelers: e.target.value })}>
              {[1,2,3,4,5,6].map(n => <option key={n} value={n}>{n} {n === 1 ? "person" : "people"}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label>Accommodation Type</label>
            <select value={form.accommodation} onChange={e => setForm({ ...form, accommodation: e.target.value })}>
              <option value="budget">Budget (Hostel / Guesthouse)</option>
              <option value="mid-range">Mid-Range (3-Star Hotel)</option>
              <option value="luxury">Luxury (4-5 Star)</option>
            </select>
          </div>
          <div className="form-group form-full">
            <label>Interests (pick any)</label>
            <div className="interests-grid">
              {INTERESTS.map(i => <div key={i} className={`interest-tag ${form.interests.includes(i) ? "active" : ""}`} onClick={() => toggleInterest(i)}>{i}</div>)}
            </div>
          </div>
        </div>
        <button className="btn-primary" style={{ marginTop: 12 }} onClick={generate}>🗺️ Generate My Trip Plan</button>
      </div>
    </>
  );
}

// ─── Trip Result ─────────────────────────────────────────────────────────────
function TripResult({ plan, form }) {
  const [tab, setTab] = useState("itinerary");

  const mapsUrl = (place) => `https://www.google.com/maps/search/${encodeURIComponent(place + " " + form.destination)}`;
  const embedUrl = (place) => `https://www.google.com/maps/embed/v1/search?q=${encodeURIComponent(place + " " + form.destination)}&key=${GOOGLE_MAPS_API_KEY}`;

  return (
    <div className="trip-result">
      <div className="trip-hero">
        <div className="trip-hero-content">
          <div className="trip-title">{plan.title || `Your ${form.days}-Day {form.destination} Adventure`}</div>
          <p style={{ color: "var(--muted)", marginTop: 8 }}>{plan.summary}</p>
          <div className="trip-meta">
            <div className="trip-badge"><span className="trip-badge-icon">📍</span>{form.destination}</div>
            <div className="trip-badge"><span className="trip-badge-icon">📅</span>{form.days} Days</div>
            <div className="trip-badge"><span className="trip-badge-icon">💰</span>{form.currency} {Number(form.budget).toLocaleString()}</div>
            <div className="trip-badge"><span className="trip-badge-icon">👥</span>{form.travelers} Traveler{form.travelers > 1 ? "s" : ""}</div>
          </div>
        </div>
      </div>

      <div className="tabs">
        {[["itinerary","🗓️ Itinerary"],["transport","🚌 Transport"],["hotels","🏨 Hotels"],["budget","💸 Budget"]].map(([k, label]) => (
          <button key={k} className={`tab ${tab === k ? "active" : ""}`} onClick={() => setTab(k)}>{label}</button>
        ))}
      </div>

      {tab === "itinerary" && (
        <div>
          {(plan.days || []).map((day, i) => (
            <div className="day-card" key={i}>
              <div className="day-header">
                <div className="day-number">{i + 1}</div>
                <div>
                  <div className="day-title">{day.title}</div>
                  <div className="day-subtitle">{day.theme}</div>
                </div>
              </div>
              <div className="timeline">
                {(day.activities || []).map((act, j) => (
                  <div className="timeline-item" key={j}>
                    <div className="timeline-dot" />
                    <div className="timeline-time">{act.time}</div>
                    <div className="timeline-content">
                      <div className="timeline-title">{act.name}</div>
                      <div className="timeline-desc">{act.description}</div>
                      <div className="timeline-tags">
                        <span className={`timeline-tag ${act.type === "food" ? "food" : act.type === "transport" ? "transport" : ""}`}>{act.type}</span>
                        {act.cost && <span className="timeline-tag food">~{form.currency} {act.cost}</span>}
                      </div>
                      <a className="map-btn" href={mapsUrl(act.name)} target="_blank" rel="noopener noreferrer">
                        📍 View on Google Maps
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "transport" && (
        <div>
          <div className="transport-card">
            <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>Getting to {form.destination}</h3>
            <p style={{ color: "var(--muted)", fontSize: 14 }}>{plan.transport?.overview}</p>
            <div className="transport-options">
              {(plan.transport?.options || []).map((opt, i) => (
                <div className="transport-option" key={i}>
                  <div className="transport-icon">{opt.icon}</div>
                  <div className="transport-name">{opt.mode}</div>
                  <div className="transport-detail">{opt.duration} · {form.currency} {opt.cost}</div>
                  <div className="transport-detail" style={{ marginTop: 8 }}>{opt.tip}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="transport-card">
            <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>Getting Around Locally</h3>
            <div className="transport-options">
              {(plan.transport?.local || []).map((opt, i) => (
                <div className="transport-option" key={i}>
                  <div className="transport-icon">{opt.icon}</div>
                  <div className="transport-name">{opt.mode}</div>
                  <div className="transport-detail">{opt.detail}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="map-embed">
            <iframe title="destination-map" src={`https://maps.google.com/maps?q=${encodeURIComponent(form.destination)}&output=embed`} allowFullScreen loading="lazy" />
          </div>
        </div>
      )}

      {tab === "hotels" && (
        <div>
          <p style={{ color: "var(--muted)", marginBottom: 20, fontSize: 14 }}>{plan.hotels?.intro}</p>
          <div className="hotel-grid">
            {(plan.hotels?.options || []).map((h, i) => (
              <div className="hotel-card" key={i}>
                {h.recommended && <div className="hotel-badge-top rec">⭐ Recommended</div>}
                <div className="hotel-name">{h.name}</div>
                <div className="hotel-stars">{"★".repeat(h.stars)}{"☆".repeat(5 - h.stars)}</div>
                <div className="hotel-price">{form.currency} {h.pricePerNight} <span>/ night</span></div>
                <p style={{ fontSize: 13, color: "var(--muted)", marginTop: 8 }}>{h.description}</p>
                <div className="hotel-amenities">{(h.amenities || []).map(a => <span className="hotel-amenity" key={a}>{a}</span>)}</div>
                <a className="map-btn" href={mapsUrl(h.name)} target="_blank" rel="noopener noreferrer">📍 View on Map</a>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "budget" && (
        <div>
          <div className="budget-breakdown">
            <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 20 }}>Budget Breakdown</h3>
            {(plan.budget?.breakdown || []).map((row, i) => (
              <div className="budget-row" key={i}>
                <span className="budget-label">{row.category}</span>
                <span>{form.currency} {row.amount?.toLocaleString()}</span>
              </div>
            ))}
            <div className="budget-row">
              <span>Total Estimated</span>
              <span>{form.currency} {plan.budget?.total?.toLocaleString()}</span>
            </div>
          </div>
          {plan.budget?.tips && (
            <div className="transport-card" style={{ marginTop: 20 }}>
              <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 12 }}>💡 Money-Saving Tips</h3>
              {(plan.budget.tips || []).map((tip, i) => (
                <div key={i} style={{ display: "flex", gap: 10, marginBottom: 10 }}>
                  <span style={{ color: "var(--success)", flexShrink: 0 }}>✓</span>
                  <span style={{ fontSize: 14, color: "var(--muted)" }}>{tip}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [user, setUser] = useState(null);
  const [plan, setPlan] = useState(null);
  const [formData, setFormData] = useState(null);

  const generatePlan = async (form) => {
    setFormData(form);
    const prompt = `You are an expert travel planner. Generate a detailed travel plan for the following trip and respond ONLY with a valid JSON object, no markdown, no explanation.

Trip Details:
- Destination: ${form.destination}
- Days: ${form.days}
- Budget: ${form.currency} ${form.budget} total
- Travelers: ${form.travelers}
- Accommodation: ${form.accommodation}
- Interests: ${form.interests.join(", ") || "general sightseeing"}

Generate a JSON object with this EXACT structure:
{
  "title": "catchy trip title",
  "summary": "2-sentence overview of the trip experience",
  "days": [
    {
      "title": "Day title",
      "theme": "theme/focus of the day",
      "activities": [
        {
          "time": "9:00 AM",
          "name": "Place/Activity name",
          "description": "2-3 sentence description with what to do, what to eat, tips",
          "type": "sightseeing|food|cafe|hotel|shopping|adventure",
          "cost": estimated_cost_as_number_in_given_currency
        }
      ]
    }
  ],
  "transport": {
    "overview": "paragraph about reaching ${form.destination}",
    "options": [
      { "icon": "✈️", "mode": "Flight", "duration": "2 hrs", "cost": 3500, "tip": "Book in advance" },
      { "icon": "🚂", "mode": "Train", "duration": "6 hrs", "cost": 800, "tip": "Book Tatkal if last minute" },
      { "icon": "🚌", "mode": "Bus", "duration": "8 hrs", "cost": 400, "tip": "Comfortable AC sleeper buses available" }
    ],
    "local": [
      { "icon": "🛺", "mode": "Auto Rickshaw", "detail": "Best for short distances, ₹20-100" },
      { "icon": "🚕", "mode": "Ola/Uber", "detail": "Convenient, use app for pricing" },
      { "icon": "🚲", "mode": "Rented Bikes", "detail": "₹300-500/day, explore freely" }
    ]
  },
  "hotels": {
    "intro": "Hotel recommendations for ${form.accommodation} budget in ${form.destination}",
    "options": [
      {
        "name": "Hotel Name",
        "stars": 3,
        "pricePerNight": 2500,
        "description": "Brief description with location and highlights",
        "amenities": ["WiFi", "Breakfast", "AC", "Pool"],
        "recommended": true
      }
    ]
  },
  "budget": {
    "breakdown": [
      { "category": "Accommodation (${form.days} nights)", "amount": 0 },
      { "category": "Food & Dining", "amount": 0 },
      { "category": "Transport (to destination)", "amount": 0 },
      { "category": "Local Transport", "amount": 0 },
      { "category": "Sightseeing & Entry Fees", "amount": 0 },
      { "category": "Shopping & Misc", "amount": 0 }
    ],
    "total": 0,
    "tips": ["tip1", "tip2", "tip3", "tip4"]
  }
}

Make it realistic for ${form.destination}. Include actual popular tourist spots, cafes, restaurants, and hotel names real to that location. Make all costs realistic for ${form.currency}. Return ONLY the JSON.`;

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
     headers: {
  "Content-Type": "application/json",
  "x-api-key": " import.meta.env.VITE_ANTHROPIC_KEY,",
  "anthropic-version": "2023-06-01",
  "anthropic-dangerous-direct-browser-access": "true"
},
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 4000,
        messages: [{ role: "user", content: prompt }]
      })
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.error?.message || "API error");

    const text = data.content.map(b => b.text || "").join("");
    const clean = text.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(clean);
    setPlan(parsed);
  };

  return (
    <>
      <style>{css}</style>
      <div className="app">
        {!user ? (
          <AuthScreen onLogin={setUser} />
        ) : (
          <div className="dashboard">
            <div className="topbar">
              <div className="topbar-logo">Wandr AI</div>
              <div className="topbar-user">
                <div className="avatar">{initials(user.name)}</div>
                <span style={{ fontSize: 14, color: "var(--muted)" }}>{user.name}</span>
                {plan && <button className="btn-logout" onClick={() => setPlan(null)}>New Trip</button>}
                <button className="btn-logout" onClick={() => { setUser(null); setPlan(null); }}>Logout</button>
              </div>
            </div>
            <div className="plan-container">
              {!plan ? (
                <>
                  <div className="plan-header">
                    <h1>Welcome back, {user.name.split(" ")[0]} 👋</h1>
                    <p>Fill in your trip details and let AI plan the perfect adventure for you.</p>
                  </div>
                  <PlanForm user={user} onGenerate={generatePlan} />
                </>
              ) : (
                <TripResult plan={plan} form={formData} />
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
