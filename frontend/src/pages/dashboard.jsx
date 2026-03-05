import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";

const STATUSES = ["Applied", "Interview", "Offer", "Rejected"];

const CFG = {
  Applied:   { color: "#38BDF8", bg: "#0F2236", border: "#1E3A5F" },
  Interview: { color: "#A78BFA", bg: "#1A1030", border: "#2D1F5E" },
  Offer:     { color: "#34D399", bg: "#0D2420", border: "#1A3D35" },
  Rejected:  { color: "#F87171", bg: "#2D0F0F", border: "#5E1F1F" },
};

const BLANK = { company: "", position: "", status: "Applied", location: "" };

export default function Dashboard() {
  const navigate = useNavigate();
  const [jobs, setJobs]           = useState([]);
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState("");
  const [filter, setFilter]       = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [form, setForm]           = useState(BLANK);
  const [editId, setEditId]       = useState(null);
  const [saving, setSaving]       = useState(false);

  // ── Auth guard ──────────────────────────────────────────────────────────────
  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate("/login");
      return;
    }
    fetchJobs();
  }, []);

  // ── API calls ───────────────────────────────────────────────────────────────
  const fetchJobs = async () => {
    try {
      setLoading(true);
      const { data } = await API.get("/jobs");
      setJobs(data);
    } catch {
      setError("Could not load jobs. Make sure your backend is running on port 5000.");
    } finally {
      setLoading(false);
    }
  };

  const saveJob = async () => {
    if (!form.company.trim() || !form.position.trim()) return;
    setSaving(true);
    try {
      if (editId) {
        const { data } = await API.put(`/jobs/${editId}`, form);
        setJobs(jobs.map((j) => (j._id === editId ? data : j)));
      } else {
        const { data } = await API.post("/jobs", form);
        setJobs([data, ...jobs]);
      }
      closeModal();
    } catch {
      alert("Failed to save. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const deleteJob = async (id) => {
    if (!window.confirm("Delete this application?")) return;
    try {
      await API.delete(`/jobs/${id}`);
      setJobs(jobs.filter((j) => j._id !== id));
    } catch {
      alert("Failed to delete.");
    }
  };

  // ── Modal helpers ───────────────────────────────────────────────────────────
  const openAdd  = ()    => { setForm(BLANK); setEditId(null); setShowModal(true); };
  const openEdit = (job) => { setForm({ company: job.company, position: job.position, status: job.status, location: job.location || "" }); setEditId(job._id); setShowModal(true); };
  const closeModal = ()  => { setShowModal(false); setEditId(null); };

  const logout = () => { localStorage.removeItem("token"); navigate("/login"); };

  // ── Derived data ─────────────────────────────────────────────────────────────
  const counts   = STATUSES.reduce((a, s) => ({ ...a, [s]: jobs.filter((j) => j.status === s).length }), {});
  const filtered = filter === "All" ? jobs : jobs.filter((j) => j.status === filter);

  // ── Render ────────────────────────────────────────────────────────────────────
  return (
    <div style={s.page}>
      <style>{css}</style>

      {/* ── Sidebar ── */}
      <aside style={s.sidebar}>
        <div>
          <Link to="/" style={s.logoRow}>
            <span style={{ color: "#38BDF8", fontSize: 18 }}>◈</span>
            <span style={s.logoText}>JobTrackr</span>
          </Link>

          <p style={s.sideLabel}>OVERVIEW</p>

          <button
            style={{ ...s.sideItem, ...(filter === "All" ? s.sideActive : {}) }}
            onClick={() => setFilter("All")}
          >
            <span>📋</span>
            <span style={{ flex: 1, textAlign: "left" }}>All Applications</span>
            <span style={s.sideCount}>{jobs.length}</span>
          </button>

          {STATUSES.map((st) => (
            <button
              key={st}
              style={{ ...s.sideItem, ...(filter === st ? s.sideActive : {}) }}
              onClick={() => setFilter(st)}
            >
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: CFG[st].color, display: "inline-block", flexShrink: 0 }} />
              <span style={{ flex: 1, textAlign: "left" }}>{st}</span>
              <span style={{ ...s.sideCount, color: CFG[st].color }}>{counts[st] || 0}</span>
            </button>
          ))}
        </div>

        <button style={s.logoutBtn} onClick={logout}>↩ Sign Out</button>
      </aside>

      {/* ── Main ── */}
      <main style={s.main}>
        {/* Top bar */}
        <div style={s.topBar}>
          <div>
            <h1 style={s.pageTitle}>{filter === "All" ? "All Applications" : filter}</h1>
            <p style={s.pageSub}>{filtered.length} application{filtered.length !== 1 ? "s" : ""}</p>
          </div>
          <button style={s.addBtn} onClick={openAdd}>+ New Application</button>
        </div>

        {/* Stat cards */}
        <div style={s.statsRow}>
          {STATUSES.map((st) => (
            <div
              key={st}
              style={{ ...s.statCard, borderTopColor: CFG[st].color, cursor: "pointer" }}
              onClick={() => setFilter(st)}
              className="stat-card"
            >
              <div style={{ fontSize: 28, fontWeight: 800, color: CFG[st].color }}>{counts[st] || 0}</div>
              <div style={{ fontSize: 12, color: "#475569", marginTop: 3 }}>{st}</div>
            </div>
          ))}
        </div>

        {/* States */}
        {loading && (
          <div style={s.centered}>
            <div className="spin" style={s.spinner} />
            <p style={{ color: "#475569", marginTop: 16 }}>Loading applications...</p>
          </div>
        )}

        {!loading && error && (
          <div style={s.errorBox}>
            ⚠️ {error}
          </div>
        )}

        {!loading && !error && filtered.length === 0 && (
          <div style={s.centered}>
            <div style={{ fontSize: 52, marginBottom: 16 }}>📭</div>
            <p style={{ color: "#64748B", fontSize: 16, marginBottom: 20 }}>
              {filter === "All" ? "No applications yet." : `No "${filter}" applications.`}
            </p>
            <button style={s.addBtn} onClick={openAdd}>Add your first one →</button>
          </div>
        )}

        {/* Job grid */}
        {!loading && !error && filtered.length > 0 && (
          <div style={s.grid}>
            {filtered.map((job) => {
              const cfg = CFG[job.status] || CFG["Applied"];
              return (
                <div key={job._id} style={{ ...s.jobCard, borderColor: cfg.border }} className="job-card">
                  <div style={s.cardTop}>
                    <span style={{ ...s.badge, background: cfg.bg, color: cfg.color, border: `1px solid ${cfg.border}` }}>
                      <span style={{ width: 6, height: 6, borderRadius: "50%", background: cfg.color, display: "inline-block" }} />
                      {job.status}
                    </span>
                    <button style={s.deleteBtn} onClick={() => deleteJob(job._id)} title="Delete">✕</button>
                  </div>

                  <div style={s.company}>{job.company}</div>
                  <div style={s.position}>{job.position}</div>

                  {job.location && (
                    <div style={s.location}>📍 {job.location}</div>
                  )}

                  <div style={s.date}>
                    {new Date(job.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </div>

                  <button style={s.editBtn} onClick={() => openEdit(job)}>✏️ Edit</button>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* ── Modal ── */}
      {showModal && (
        <div style={s.backdrop} onClick={(e) => e.target === e.currentTarget && closeModal()}>
          <div style={s.modal} className="modal-anim">
            <div style={s.modalHeader}>
              <h3 style={s.modalTitle}>{editId ? "Edit Application" : "New Application"}</h3>
              <button style={s.closeBtn} onClick={closeModal}>✕</button>
            </div>

            <div style={s.modalBody}>
              {[
                { label: "Company *",  key: "company",  type: "text", ph: "e.g. Google" },
                { label: "Role *",     key: "position", type: "text", ph: "e.g. Frontend Engineer" },
                { label: "Location",   key: "location", type: "text", ph: "e.g. Remote / New York" },
              ].map(({ label, key, type, ph }) => (
                <div key={key} style={s.field}>
                  <label style={s.label}>{label}</label>
                  <input
                    type={type}
                    placeholder={ph}
                    value={form[key]}
                    onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                    style={s.input}
                    className="inp"
                  />
                </div>
              ))}

              <div style={s.field}>
                <label style={s.label}>Status</label>
                <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} style={s.input} className="inp">
                  {STATUSES.map((st) => <option key={st}>{st}</option>)}
                </select>
              </div>
            </div>

            <div style={s.modalFooter}>
              <button style={s.cancelBtn} onClick={closeModal}>Cancel</button>
              <button style={s.saveBtn} onClick={saveJob} disabled={saving}>
                {saving ? "Saving..." : editId ? "Save Changes" : "Add Application"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const s = {
  page:       { display: "flex", minHeight: "100vh", background: "#060B14", fontFamily: "'Outfit',sans-serif", color: "#E2E8F0" },
  // Sidebar
  sidebar:    { width: 240, background: "#0A1628", borderRight: "1px solid #1E3A5F", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "24px 16px", flexShrink: 0 },
  logoRow:    { display: "flex", alignItems: "center", gap: 8, textDecoration: "none", marginBottom: 28 },
  logoText:   { fontFamily: "'Syne',sans-serif", fontSize: 17, fontWeight: 800, color: "#F8FAFC" },
  sideLabel:  { fontSize: 10, color: "#334155", fontWeight: 700, letterSpacing: "0.1em", padding: "0 8px", marginBottom: 8 },
  sideItem:   { display: "flex", alignItems: "center", gap: 10, width: "100%", padding: "10px 10px", borderRadius: 8, border: "none", background: "transparent", color: "#64748B", cursor: "pointer", fontSize: 13, fontFamily: "'Outfit',sans-serif", marginBottom: 2, transition: "all .15s" },
  sideActive: { background: "#0F2236", color: "#E2E8F0" },
  sideCount:  { fontSize: 11, color: "#475569", marginLeft: "auto" },
  logoutBtn:  { background: "transparent", border: "1px solid #1E3A5F", color: "#475569", padding: "10px", borderRadius: 8, cursor: "pointer", fontFamily: "'Outfit',sans-serif", fontSize: 13, width: "100%", transition: "all .15s" },
  // Main
  main:       { flex: 1, padding: "32px 36px", overflowY: "auto" },
  topBar:     { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 },
  pageTitle:  { fontFamily: "'Syne',sans-serif", fontSize: 26, fontWeight: 800, color: "#F8FAFC", margin: 0 },
  pageSub:    { color: "#475569", fontSize: 13, marginTop: 4 },
  addBtn:     { background: "#38BDF8", color: "#060B14", border: "none", padding: "11px 22px", borderRadius: 9, fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "'Outfit',sans-serif", whiteSpace: "nowrap" },
  // Stats
  statsRow:   { display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 28 },
  statCard:   { background: "#0D1B2E", border: "1px solid #1E3A5F", borderTop: "3px solid", borderRadius: 12, padding: "18px 20px", transition: "transform .15s" },
  // Job grid
  grid:       { display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: 16 },
  jobCard:    { background: "#0D1B2E", border: "1px solid", borderRadius: 14, padding: 20, display: "flex", flexDirection: "column", gap: 8, transition: "all .2s" },
  cardTop:    { display: "flex", justifyContent: "space-between", alignItems: "center" },
  badge:      { display: "inline-flex", alignItems: "center", gap: 5, padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 700 },
  company:    { fontFamily: "'Syne',sans-serif", fontSize: 17, fontWeight: 700, color: "#F1F5F9", lineHeight: 1.3 },
  position:   { fontSize: 13, color: "#64748B" },
  location:   { fontSize: 12, color: "#475569" },
  date:       { fontSize: 11, color: "#334155", marginTop: 4 },
  editBtn:    { background: "#0F2236", border: "1px solid #1E3A5F", color: "#94A3B8", padding: "8px", borderRadius: 7, cursor: "pointer", fontFamily: "'Outfit',sans-serif", fontSize: 12, marginTop: 8 },
  deleteBtn:  { background: "transparent", border: "none", color: "#334155", cursor: "pointer", fontSize: 13, padding: 4, borderRadius: 5, lineHeight: 1 },
  // Empty / loading
  centered:   { display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", paddingTop: 80 },
  spinner:    { width: 36, height: 36, border: "3px solid #1E3A5F", borderTop: "3px solid #38BDF8", borderRadius: "50%" },
  errorBox:   { background: "#2D0F0F", border: "1px solid #5E1F1F", color: "#F87171", padding: "16px 20px", borderRadius: 10, fontSize: 14 },
  // Modal
  backdrop:   { position: "fixed", inset: 0, background: "rgba(0,0,0,.75)", backdropFilter: "blur(6px)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center" },
  modal:      { background: "#0D1B2E", border: "1px solid #1E3A5F", borderRadius: 18, width: "100%", maxWidth: 480, padding: 28, maxHeight: "90vh", overflowY: "auto" },
  modalHeader:{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22 },
  modalTitle: { fontFamily: "'Syne',sans-serif", fontSize: 20, fontWeight: 800, color: "#F8FAFC", margin: 0 },
  closeBtn:   { background: "transparent", border: "none", color: "#475569", cursor: "pointer", fontSize: 18, lineHeight: 1, padding: 4 },
  modalBody:  { display: "flex", flexDirection: "column", gap: 16 },
  field:      { display: "flex", flexDirection: "column", gap: 6 },
  label:      { fontSize: 13, fontWeight: 600, color: "#94A3B8" },
  input:      { background: "#060B14", border: "1px solid #1E3A5F", color: "#E2E8F0", borderRadius: 8, padding: "10px 12px", fontFamily: "'Outfit',sans-serif", fontSize: 14, outline: "none", width: "100%" },
  modalFooter:{ display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 22 },
  cancelBtn:  { background: "transparent", border: "1px solid #1E3A5F", color: "#64748B", padding: "10px 20px", borderRadius: 8, cursor: "pointer", fontFamily: "'Outfit',sans-serif", fontSize: 14 },
  saveBtn:    { background: "#38BDF8", color: "#060B14", border: "none", padding: "10px 22px", borderRadius: 8, fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "'Outfit',sans-serif" },
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Syne:wght@700;800&display=swap');
  *{box-sizing:border-box;margin:0;padding:0}
  .job-card:hover{transform:translateY(-2px);border-color:#38BDF844 !important}
  .stat-card:hover{transform:translateY(-2px)}
  .modal-anim{animation:up .25s ease both}
  @keyframes up{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
  .inp:focus{border-color:#38BDF8 !important;box-shadow:0 0 0 3px #38BDF815}
  .spin{animation:spin 0.8s linear infinite}
  @keyframes spin{to{transform:rotate(360deg)}}
  button:hover:not(:disabled){opacity:.85;transition:opacity .15s}
  button:disabled{opacity:.55;cursor:not-allowed}
  select option{background:#0D1B2E}
`;
