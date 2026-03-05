import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await API.post("/auth/login", form);
      localStorage.setItem("token", data.token);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data || "Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={s.page}>
      <style>{css}</style>
      <div style={s.card} className="anim">
        <Link to="/" style={s.logoRow}>
          <span style={s.logoMark}>◈</span>
          <span style={s.logoText}>JobTrackr</span>
        </Link>

        <h2 style={s.title}>Welcome back</h2>
        <p style={s.sub}>Sign in to your dashboard</p>

        {error && <div style={s.errorBox}>{error}</div>}

        <form onSubmit={handleSubmit} style={s.form}>
          <div style={s.field}>
            <label style={s.label}>Email</label>
            <input
              type="email"
              placeholder="jane@example.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
              style={s.input}
              className="inp"
            />
          </div>
          <div style={s.field}>
            <label style={s.label}>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
              style={s.input}
              className="inp"
            />
          </div>

          <button type="submit" style={s.btn} disabled={loading}>
            {loading ? "Signing in..." : "Sign In →"}
          </button>
        </form>

        <p style={s.footer}>
          Don't have an account?{" "}
          <Link to="/register" style={s.link}>Sign up free</Link>
        </p>
      </div>
    </div>
  );
}

const s = {
  page: { minHeight: "100vh", background: "#060B14", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Outfit',sans-serif", padding: 24 },
  card: { background: "#0D1B2E", border: "1px solid #1E3A5F", borderRadius: 20, padding: "40px 44px", width: "100%", maxWidth: 420 },
  logoRow: { display: "flex", alignItems: "center", gap: 8, marginBottom: 28, textDecoration: "none" },
  logoMark: { fontSize: 20, color: "#38BDF8" },
  logoText: { fontFamily: "'Syne',sans-serif", fontSize: 18, fontWeight: 800, color: "#F8FAFC" },
  title: { fontFamily: "'Syne',sans-serif", fontSize: 26, fontWeight: 800, color: "#F8FAFC", margin: "0 0 6px" },
  sub: { color: "#475569", fontSize: 14, margin: "0 0 28px" },
  errorBox: { background: "#2D0F0F", border: "1px solid #EF4444", color: "#F87171", padding: "10px 14px", borderRadius: 8, fontSize: 13, marginBottom: 20 },
  form: { display: "flex", flexDirection: "column", gap: 18 },
  field: { display: "flex", flexDirection: "column", gap: 6 },
  label: { fontSize: 13, fontWeight: 600, color: "#94A3B8" },
  input: { background: "#060B14", border: "1px solid #1E3A5F", color: "#E2E8F0", borderRadius: 9, padding: "11px 14px", fontFamily: "'Outfit',sans-serif", fontSize: 14, outline: "none", width: "100%" },
  btn: { background: "#38BDF8", color: "#060B14", border: "none", padding: "13px", borderRadius: 10, fontSize: 15, fontWeight: 700, cursor: "pointer", fontFamily: "'Outfit',sans-serif", marginTop: 4, width: "100%" },
  footer: { textAlign: "center", marginTop: 24, fontSize: 13, color: "#475569" },
  link: { color: "#38BDF8", textDecoration: "none", fontWeight: 600 },
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&family=Syne:wght@800&display=swap');
  *{box-sizing:border-box;margin:0;padding:0}
  .anim{animation:up .4s ease both}
  @keyframes up{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
  .inp:focus{border-color:#38BDF8 !important;box-shadow:0 0 0 3px #38BDF820}
  button:hover:not(:disabled){opacity:.85;transform:translateY(-1px);transition:all .15s}
  button:disabled{opacity:.6;cursor:not-allowed}
`;
