import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import axios from "axios";

// ─── styles ─────────────────────────────────────────────────────────────────
const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&family=Instrument+Serif:ital@0;1&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  
  @keyframes fadeUp { from { opacity:0; transform:translateY(24px);  } to { opacity:1; transform:translateY(0);  } }
  @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
  @keyframes drift { 0%,100%{ transform:translateY(0) rotate(0deg);   } 50%{ transform:translateY(-18px) rotate(4deg);  } }
  @keyframes drift2 { 0%,100%{ transform:translateY(0) rotate(0deg);   } 50%{ transform:translateY(14px) rotate(-6deg);  } }
  @keyframes scaleIn { from{ transform:scale(.93); opacity:0; } to{ transform:scale(1); opacity:1; } }
  @keyframes shimmer { 0%{ background-position:200% center; } 100%{ background-position:-200% center; } }
  @keyframes checkPop { 0%{ transform:scale(0) rotate(-20deg); } 70%{ transform:scale(1.25) rotate(5deg); } 100%{ transform:scale(1) rotate(0); } }
  @keyframes shake { 0%,100%{ transform:translateX(0); } 20%,60%{ transform:translateX(-6px); } 40%,80%{ transform:translateX(6px); } }
  @keyframes slideRight{ from{ width:0; } to{ width:100%; } }
  @keyframes slideOut { from{ opacity:1; transform:scale(1);   } to{ opacity:0; transform:scale(1.04) translateY(-12px); } }
  @keyframes float { 0%,100%{ transform:translateY(0); } 50%{ transform:translateY(-8px); } }
  @keyframes rotateSlow{ from{ transform:rotate(0deg); } to{ transform:rotate(360deg); } }

  .page-exit { animation: slideOut .38s cubic-bezier(.4,0,.2,1) both !important; }
  .li-root { font-family:'Sora',sans-serif; min-height:100vh; background:#050d1a; display:flex; align-items:center; justify-content:center; padding:24px; overflow:hidden; position:relative; }
  .li-grid { position:fixed; inset:0; z-index:0; background-image:linear-gradient(rgba(255,255,255,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.03) 1px,transparent 1px); background-size:48px 48px; }
  .li-orb { position:fixed; border-radius:50%; filter:blur(90px); pointer-events:none; z-index:0; }
  .li-orb1 { width:460px; height:460px; background:radial-gradient(circle,rgba(99,102,241,.18) 0%,transparent 70%); top:-100px; right:-100px; animation:drift 10s ease-in-out infinite; }
  .li-orb2 { width:360px; height:360px; background:radial-gradient(circle,rgba(56,182,255,.14) 0%,transparent 70%); bottom:-80px; left:-80px; animation:drift2 12s ease-in-out infinite; }
  .li-orb3 { width:220px; height:220px; background:radial-gradient(circle,rgba(56,240,200,.09) 0%,transparent 70%); top:40%; left:10%; animation:drift 14s ease-in-out infinite reverse; }
  .li-wrap { position:relative; z-index:1; width:100%; max-width:980px; display:grid; grid-template-columns:1fr 1fr; gap:0; border-radius:28px; overflow:hidden; box-shadow:0 40px 120px rgba(0,0,0,.6),0 0 0 1px rgba(255,255,255,.07); animation:scaleIn .55s cubic-bezier(.34,1.56,.64,1) both; }
  @media(max-width:720px){ .li-wrap{ grid-template-columns:1fr; } .li-right{ display:none; } }
  .li-left { background:#070e1c; padding:48px 42px; position:relative; }
  .li-brand { display:flex; align-items:center; gap:12px; margin-bottom:32px; animation:fadeUp .5s .1s both; }
  .li-logo { width:42px; height:42px; border-radius:13px; background:linear-gradient(135deg,#38b6ff,#6366f1); display:flex; align-items:center; justify-content:center; font-size:19px; box-shadow:0 6px 20px rgba(56,182,255,.38); }
  .li-brand-name { font-family:'Instrument Serif',serif; font-size:25px; color:#fff; }
  .li-brand-tag { font-size:10.5px; color:rgba(255,255,255,.35); letter-spacing:.7px; text-transform:uppercase; }
  .li-head { margin-bottom:28px; animation:fadeUp .5s .18s both; }
  .li-head h1 { font-size:26px; font-weight:700; color:#fff; margin-bottom:5px; }
  .li-head p { font-size:13px; color:rgba(255,255,255,.35); }
  .li-field { margin-bottom:16px; }
  .li-field:nth-child(1){ animation:fadeUp .5s .22s both; }
  .li-field:nth-child(2){ animation:fadeUp .5s .28s both; }
  .li-field:nth-child(3){ animation:fadeUp .5s .34s both; }
  .li-label { display:block; font-size:11.5px; color:rgba(255,255,255,.45); text-transform:uppercase; letter-spacing:.6px; margin-bottom:7px; font-weight:500; }
  .li-input { width:100%; background:rgba(255,255,255,.04); border:1.5px solid rgba(255,255,255,.08); border-radius:12px; padding:11px 14px; color:#fff; font-size:14px; font-family:'Sora',sans-serif; transition:border-color .2s, box-shadow .2s, background .2s; outline:none; }
  .li-input::placeholder { color:rgba(255,255,255,.2); }
  .li-input:focus { border-color:#6366f1; background:rgba(99,102,241,.05); box-shadow:0 0 0 3px rgba(99,102,241,.13); }
  .li-input:hover:not(:focus) { border-color:rgba(255,255,255,.15); }
  .li-input.shake { animation:shake .4s ease both; border-color:rgba(255,107,107,.6) !important; }
  .li-role-wrap { display:grid; grid-template-columns:1fr 1fr; gap:8px; }
  .li-role-btn { padding:11px; border-radius:12px; border:1.5px solid rgba(255,255,255,.08); background:rgba(255,255,255,.03); color:rgba(255,255,255,.45); font-size:13px; font-family:'Sora',sans-serif; font-weight:500; cursor:pointer; transition:all .22s; display:flex; align-items:center; justify-content:center; gap:8px; }
  .li-role-btn:hover { border-color:rgba(99,102,241,.45); color:rgba(255,255,255,.75); background:rgba(99,102,241,.07); }
  .li-role-btn.active { border-color:#6366f1; background:rgba(99,102,241,.14); color:#a5b4fc; box-shadow:0 0 0 3px rgba(99,102,241,.12); }
  .li-role-btn .dot { width:7px; height:7px; border-radius:50%; background:rgba(255,255,255,.2); transition:background .2s; }
  .li-role-btn.active .dot { background:#6366f1; }
  .li-submit { width:100%; padding:13px; border:none; border-radius:14px; background:linear-gradient(135deg,#6366f1 0%,#38b6ff 100%); color:#fff; font-size:14.5px; font-family:'Sora',sans-serif; font-weight:600; cursor:pointer; letter-spacing:.2px; transition:transform .18s, box-shadow .18s, opacity .18s; margin-top:6px; position:relative; overflow:hidden; animation:fadeUp .5s .42s both; }
  .li-submit::after { content:''; position:absolute; inset:0; background:linear-gradient(135deg,rgba(255,255,255,.1),transparent); }
  .li-submit:hover:not(:disabled) { transform:translateY(-2px); box-shadow:0 12px 32px rgba(99,102,241,.38); }
  .li-submit:active:not(:disabled) { transform:translateY(0); }
  .li-submit:disabled { opacity:.6; cursor:not-allowed; }
  .li-submit .shimmer { position:absolute; inset:0; background:linear-gradient(90deg,transparent,rgba(255,255,255,.18),transparent); background-size:200% 100%; animation:shimmer 1.5s linear infinite; }
  .li-err { font-size:11.5px; color:#ff6b6b; margin-top:-8px; margin-bottom:10px; padding:8px 12px; background:rgba(255,107,107,.08); border:1px solid rgba(255,107,107,.2); border-radius:8px; animation:fadeUp .3s both; }
  .li-footer { text-align:center; font-size:12.5px; color:rgba(255,255,255,.3); margin-top:20px; animation:fadeUp .5s .48s both; }
  .li-footer a { color:#6cd4ff; font-weight:600; text-decoration:none; transition:color .15s; position:relative; }
  .li-footer a:hover { color:#a5b4fc; }
  .li-forgot { display:block; margin-bottom:8px; }
  .li-success { position:absolute; inset:0; background:#070e1c; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:14px; z-index:10; border-radius:0; animation:fadeIn .3s both; }
  .li-check { width:68px; height:68px; border-radius:50%; background:linear-gradient(135deg,#6366f1,#38b6ff); display:flex; align-items:center; justify-content:center; font-size:30px; animation:checkPop .5s cubic-bezier(.34,1.56,.64,1) both; box-shadow:0 0 0 16px rgba(99,102,241,.1); }
  .li-success h2 { font-size:21px; color:#fff; font-weight:700; }
  .li-success p { font-size:13px; color:rgba(255,255,255,.38); }
  .li-right { background:linear-gradient(145deg,#0f1f3d 0%,#0a1628 40%,#0d1f3a 100%); padding:52px 44px; display:flex; flex-direction:column; justify-content:center; gap:28px; border-left:1px solid rgba(255,255,255,.06); }
  .li-r-brand { animation:fadeUp .6s .1s both; }
  .li-r-divider { width:48px; height:2px; background:linear-gradient(90deg,#6366f1,#38b6ff); border-radius:2px; animation:slideRight .8s .3s both; }
  .li-r-title { font-family:'Instrument Serif',serif; font-size:36px; line-height:1.15; color:#fff; animation:fadeUp .6s .2s both; }
  .li-r-title em { color:#a5b4fc; font-style:italic; }
  .li-r-sub { font-size:13.5px; color:rgba(255,255,255,.42); line-height:1.7; animation:fadeUp .6s .3s both; }
  .li-shield-wrap { display:flex; justify-content:center; animation:fadeUp .6s .35s both; }
  .li-shield { width:130px; height:130px; position:relative; animation:float 4s ease-in-out infinite; }
  .li-shield-bg { width:100%; height:100%; border-radius:24px; background:linear-gradient(135deg,rgba(99,102,241,.2),rgba(56,182,255,.1)); border:1.5px solid rgba(99,102,241,.3); display:flex; align-items:center; justify-content:center; font-size:58px; backdrop-filter:blur(10px); box-shadow:0 20px 60px rgba(99,102,241,.2); }
  .li-ring { position:absolute; inset:-12px; border-radius:32px; border:1px solid rgba(99,102,241,.15); animation:rotateSlow 12s linear infinite; }
  .li-ring::after { content:''; position:absolute; top:-3px; left:50%; width:6px; height:6px; background:#6366f1; border-radius:50%; transform:translateX(-50%); box-shadow:0 0 8px #6366f1; }
  .li-stat-row { display:grid; grid-template-columns:1fr 1fr; gap:12px; animation:fadeUp .6s .45s both; }
  .li-stat { background:rgba(255,255,255,.03); border:1px solid rgba(255,255,255,.06); border-radius:14px; padding:14px 16px; }
  .li-stat-num { font-size:20px; font-weight:700; color:#a5b4fc; font-family:'Instrument Serif',serif; }
  .li-stat-lbl { font-size:11px; color:rgba(255,255,255,.35); margin-top:2px; }
  .li-signup-link { display:inline-flex; align-items:center; gap:5px; }
  .li-signup-link::after { content:'→'; transition:transform .2s; display:inline-block; }
  .li-signup-link:hover::after { transform:translateX(4px); }
  .li-pass-wrap { position:relative; }
  .li-eye-btn { position:absolute; right:12px; top:50%; transform:translateY(-50%); background:none; border:none; cursor:pointer; padding:4px; color:rgba(255,255,255,.3); font-size:16px; line-height:1; transition:color .2s; display:flex; align-items:center; justify-content:center; }
  .li-eye-btn:hover { color:rgba(255,255,255,.75); }
  .li-eye-btn svg { width:18px; height:18px; stroke:currentColor; fill:none; stroke-width:1.8; stroke-linecap:round; stroke-linejoin:round; }
`;

const EyeOpen = () => (
  <svg viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
);
const EyeOff = () => (
  <svg viewBox="0 0 24 24"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
);

export default function Login() {
  const [role, setRole] = useState<"patient"|"doctor">("patient");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [shake, setShake] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const id = "cure-ai-login-styles";
    if (!document.getElementById(id)) {
      const s = document.createElement("style");
      s.id = id; s.textContent = STYLES;
      document.head.appendChild(s);
    }
  }, []);

  const goToSignup = (e: React.MouseEvent) => {
    e.preventDefault();
    setExiting(true);
    setTimeout(() => navigate("/signup"), 360);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await axios.post("http://localhost:8080/api/login", { email, password, role });
      localStorage.setItem("cureai_token", res.data.token);
      localStorage.setItem("cureai_role", res.data.role);
      setSuccess(true);
      // FIXED NAVIGATION PATHS
      setTimeout(() => navigate(res.data.role === "doctor" ? "/doctor/dashboard" : "/patient/dashboard"), 2000);
    } catch (apiErr: any) {
      const users: any[] = JSON.parse(localStorage.getItem("cureai_users") || "[]");
      const match = users.find(u => u.email === email && u.password === password && u.role === role);

      if (match) {
        localStorage.setItem("cureai_token", "offline-token");
        localStorage.setItem("cureai_role", match.role);
        setSuccess(true);
        // FIXED NAVIGATION PATHS
        setTimeout(() => navigate(match.role === "doctor" ? "/doctor/dashboard" : "/patient/dashboard"), 2000);
      } else {
        const msg = apiErr?.response?.data?.message || "Invalid email or password.";
        setError(msg);
        setShake(true);
        setTimeout(() => setShake(false), 500);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="li-root">
      <div className="li-grid" />
      <div className="li-orb li-orb1" />
      <div className="li-orb li-orb2" />
      <div className="li-orb li-orb3" />
      <div className={`li-wrap${exiting ? " page-exit" : ""}`}>
        <div className="li-left">
          {success && (
            <div className="li-success">
              <div className="li-check">✓</div>
              <h2>Welcome back!</h2>
              <p>Taking you to your dashboard…</p>
            </div>
          )}
          <div className="li-brand">
            <div className="li-logo">🩺</div>
            <div>
              <div className="li-brand-name">CureAI</div>
              <div className="li-brand-tag">Intelligent Healthcare</div>
            </div>
          </div>
          <div className="li-head">
            <h1>Welcome back</h1>
            <p>Sign in to access your account</p>
          </div>
          <form onSubmit={handleLogin}>
            <div className="li-field">
              <label className="li-label">Email Address</label>
              <input className={`li-input${shake ? " shake" : ""}`} type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
            <div className="li-field">
              <label className="li-label">Password</label>
              <div className="li-pass-wrap">
                <input className={`li-input${shake ? " shake" : ""}`} type={showPass ? "text" : "password"} placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} style={{ paddingRight: "42px" }} required />
                <button type="button" className="li-eye-btn" onClick={() => setShowPass(p => !p)} aria-label={showPass ? "Hide password" : "Show password"}>
                  {showPass ? <EyeOff /> : <EyeOpen />}
                </button>
              </div>
            </div>
            {error && <div className="li-err">⚠ {error}</div>}
            <div className="li-field">
              <label className="li-label">Sign in as</label>
              <div className="li-role-wrap">
                <button type="button" className={`li-role-btn${role==="patient"?" active":""}`} onClick={()=>setRole("patient")}><span className="dot"/><span>🧑‍⚕️ Patient</span></button>
                <button type="button" className={`li-role-btn${role==="doctor"?" active":""}`} onClick={()=>setRole("doctor")}><span className="dot"/><span>👨‍⚕️ Doctor</span></button>
              </div>
            </div>
            <button type="submit" className="li-submit" disabled={loading}>{loading ? <><span className="shimmer"/><span>Authenticating…</span></> : "Sign In →"}</button>
            <div className="li-footer">
              <a href="/forgot-password" className="li-forgot" style={{color:"rgba(255,255,255,.28)"}}>Forgot password?</a>
              Don't have an account?{" "}
              <a href="/signup" className="li-signup-link" onClick={goToSignup}>Create one</a>
            </div>
          </form>
        </div>
        <div className="li-right">
          <div className="li-r-brand"><div style={{fontFamily:"'Instrument Serif',serif",fontSize:"18px",color:"rgba(255,255,255,.5)",letterSpacing:".5px"}}>Trusted by 50,000+ patients</div></div>
          <div className="li-r-divider" />
          <h2 className="li-r-title">Secure.<br /><em>Intelligent.</em><br />Always on.</h2>
          <p className="li-r-sub">Your health records, doctor connections, and AI-powered insights — protected with enterprise-grade encryption.</p>
          <div className="li-shield-wrap"><div className="li-shield"><div className="li-ring" /><div className="li-shield-bg">🔐</div></div></div>
          <div className="li-stat-row">
            <div className="li-stat"><div className="li-stat-num">99.9%</div><div className="li-stat-lbl">Uptime SLA</div></div>
            <div className="li-stat"><div className="li-stat-num">256-bit</div><div className="li-stat-lbl">Encryption</div></div>
            <div className="li-stat"><div className="li-stat-num">2,400+</div><div className="li-stat-lbl">Certified Doctors</div></div>
            <div className="li-stat"><div className="li-stat-num">HIPAA</div><div className="li-stat-lbl">Compliant</div></div>
          </div>
        </div>
      </div>
    </div>
  );
}