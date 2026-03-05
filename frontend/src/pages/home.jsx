import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div style={s.page}>
      <style>{css}</style>
      <div style={s.gridBg} aria-hidden="true" />
      <div style={s.glow} aria-hidden="true" />

      <nav style={s.nav}>
        <div style={s.logo}>
          <span style={s.logoMark}>◈</span>
          <span style={s.logoText}>JobTrackr</span>
        </div>
        <div style={s.navBtns}>
          <button style={s.ghostBtn} onClick={() => navigate("/login")}>Sign In</button>
          <button style={s.primaryBtn} onClick={() => navigate("/register")}>Get Started</button>
        </div>
      </nav>

      <section style={s.hero}>
        <div className="a1" style={s.pill}>✦ Free · No credit card required</div>
        <h1 className="a2" style={s.h1}>
          Track Every Job.<br />
          <span style={s.accent}>Land the Offer.</span>
        </h1>
        <p className="a3" style={s.desc}>
          Stop losing track of applications in spreadsheets.<br />
          JobTrackr keeps your entire job search organized in one place.
        </p>
        <div className="a4" style={s.ctaRow}>
          <button style={s.bigBtn} onClick={() => navigate("/register")}>Start Tracking Free →</button>
          <button style={s.outlineBtn} onClick={() => navigate("/login")}>I have an account</button>
        </div>
        <div className="a5" style={s.cards}>
          {[
            { label: "Applied",   icon: "📨", color: "#38BDF8" },
            { label: "Interview", icon: "🎙️", color: "#A78BFA" },
            { label: "Offer",     icon: "🎉", color: "#34D399" },
            { label: "Rejected",  icon: "❌", color: "#F87171" },
          ].map((c) => (
            <div key={c.label} style={{ ...s.card, borderColor: c.color + "44" }}>
              <span style={{ fontSize: 24 }}>{c.icon}</span>
              <span style={{ color: c.color, fontWeight: 700, fontSize: 13, marginTop: 6 }}>{c.label}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

const s = {
  page: { minHeight: "100vh", background: "#060B14", fontFamily: "'Outfit',sans-serif", color: "#E2E8F0", position: "relative", overflow: "hidden" },
  gridBg: { position: "absolute", inset: 0, backgroundImage: "linear-gradient(#1E3A5F22 1px,transparent 1px),linear-gradient(90deg,#1E3A5F22 1px,transparent 1px)", backgroundSize: "48px 48px", pointerEvents: "none" },
  glow: { position: "absolute", top: "20%", left: "50%", transform: "translateX(-50%)", width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle,#38BDF811 0%,transparent 70%)", pointerEvents: "none" },
  nav: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 48px", position: "relative", zIndex: 10 },
  logo: { display: "flex", alignItems: "center", gap: 10 },
  logoMark: { fontSize: 22, color: "#38BDF8" },
  logoText: { fontFamily: "'Syne',sans-serif", fontSize: 20, fontWeight: 800, color: "#F8FAFC" },
  navBtns: { display: "flex", gap: 12 },
  ghostBtn: { background: "transparent", border: "1px solid #1E3A5F", color: "#94A3B8", padding: "9px 22px", borderRadius: 8, cursor: "pointer", fontFamily: "'Outfit',sans-serif", fontSize: 14 },
  primaryBtn: { background: "#38BDF8", border: "none", color: "#060B14", padding: "9px 22px", borderRadius: 8, cursor: "pointer", fontFamily: "'Outfit',sans-serif", fontSize: 14, fontWeight: 700 },
  hero: { display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", paddingTop: "10vh", position: "relative", zIndex: 10, paddingBottom: 60 },
  pill: { background: "#0D1B2E", border: "1px solid #1E3A5F", color: "#38BDF8", padding: "6px 18px", borderRadius: 20, fontSize: 12, fontWeight: 600, marginBottom: 32, letterSpacing: "0.04em" },
  h1: { fontFamily: "'Syne',sans-serif", fontSize: "clamp(44px,7vw,82px)", fontWeight: 800, lineHeight: 1.08, letterSpacing: "-2px", margin: "0 0 22px", color: "#F8FAFC" },
  accent: { color: "#38BDF8", textShadow: "0 0 50px #38BDF855" },
  desc: { fontSize: 18, color: "#64748B", lineHeight: 1.75, maxWidth: 500, marginBottom: 40 },
  ctaRow: { display: "flex", gap: 14, marginBottom: 60 },
  bigBtn: { background: "#38BDF8", color: "#060B14", border: "none", padding: "14px 34px", borderRadius: 10, fontSize: 16, fontWeight: 700, cursor: "pointer", fontFamily: "'Outfit',sans-serif", boxShadow: "0 0 32px #38BDF844" },
  outlineBtn: { background: "transparent", color: "#94A3B8", border: "1px solid #1E3A5F", padding: "14px 28px", borderRadius: 10, fontSize: 15, cursor: "pointer", fontFamily: "'Outfit',sans-serif" },
  cards: { display: "flex", gap: 16 },
  card: { background: "#0D1B2E", border: "1px solid", borderRadius: 14, padding: "20px 28px", display: "flex", flexDirection: "column", alignItems: "center", minWidth: 110 },
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Syne:wght@700;800&display=swap');
  *{box-sizing:border-box;margin:0;padding:0}
  .a1{animation:up .5s .0s both}.a2{animation:up .5s .1s both}.a3{animation:up .5s .2s both}.a4{animation:up .5s .3s both}.a5{animation:up .5s .4s both}
  @keyframes up{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
  button:hover{opacity:.85;transform:translateY(-1px);transition:all .15s}
`;
