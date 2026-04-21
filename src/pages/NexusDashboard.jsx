import { useState, useEffect, useRef } from "react";
import EditProfile from "./EditProfile";
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, CartesianGrid } from "recharts";

const LAYERS = [
  { id: 0, name: "NEXUS", icon: "◈", type: "Command Center", color: "#7c3aed", score: 94, status: "active", metric: "Score: 87/100", desc: "Dashboard & Health Score" },
  { id: 1, name: "VANGUARD", icon: "☎", type: "Action Engine", color: "#2563eb", score: 88, status: "active", metric: "142 leads captured", desc: "Voice AI & Lead Capture" },
  { id: 2, name: "SPECTRA", icon: "◉", type: "Perception", color: "#0891b2", score: 70, status: "active", metric: "82% utilized", desc: "Visual AI Analysis" },
  { id: 3, name: "CORTEX", icon: "⬡", type: "Intelligence", color: "#059669", score: 0, status: "inactive", metric: "Not active", desc: "Business Brain Search" },
  { id: 4, name: "ORACLE", icon: "◎", type: "Prediction", color: "#d97706", score: 0, status: "inactive", metric: "Not active", desc: "Forecasting Engine" },
  { id: 5, name: "FORGE", icon: "⚡", type: "Automation", color: "#dc2626", score: 96, status: "active", metric: "1,847 runs", desc: "Workflow Orchestration" },
  { id: 6, name: "SHIELD", icon: "◆", type: "Protection", color: "#be123c", score: 0, status: "inactive", metric: "Not active", desc: "Security & Compliance" },
  { id: 7, name: "BRIDGE", icon: "⬌", type: "Integration", color: "#4f46e5", score: 0, status: "inactive", metric: "Not active", desc: "System Connectivity" },
  { id: 8, name: "PULSE", icon: "◌", type: "Communication", color: "#0d9488", score: 0, status: "inactive", metric: "Not active", desc: "Meeting Intelligence" },
  { id: 9, name: "VAULT", icon: "▣", type: "Financial", color: "#ca8a04", score: 0, status: "inactive", metric: "Not active", desc: "Revenue Recovery" },
  { id: 10, name: "ECHO", icon: "◐", type: "Reputation", color: "#9333ea", score: 91, status: "active", metric: "4.8★ avg", desc: "Review Management" },
  { id: 11, name: "BEACON", icon: "△", type: "Training", color: "#16a34a", score: 0, status: "inactive", metric: "Not active", desc: "AI Onboarding" },
  { id: 12, name: "TEMPO", icon: "◷", type: "Scheduling", color: "#e11d48", score: 85, status: "inactive", metric: "82% utilized", desc: "Capacity Optimization" },
];

const LEADS = [
  { id: 1, name: "Sarah Mitchell", phone: "(407) 555-0142", source: "Phone", status: "Appointment Booked", score: 92, time: "2 min ago" },
  { id: 2, name: "James Rodriguez", phone: "(321) 555-0198", source: "Web Chat", status: "New", score: 78, time: "14 min ago" },
  { id: 3, name: "Emily Chen", phone: "(689) 555-0234", source: "Phone", status: "Contacted", score: 85, time: "1 hr ago" },
  { id: 4, name: "Michael Brooks", phone: "(407) 555-0367", source: "Form", status: "Appointment Booked", score: 88, time: "2 hr ago" },
  { id: 5, name: "Lisa Patel", phone: "(321) 555-0445", source: "SMS", status: "New", score: 65, time: "3 hr ago" },
  { id: 6, name: "Robert Kim", phone: "(689) 555-0512", source: "Phone", status: "Showed", score: 95, time: "4 hr ago" },
  { id: 7, name: "Amanda Foster", phone: "(407) 555-0678", source: "Web Chat", status: "Contacted", score: 72, time: "5 hr ago" },
  { id: 8, name: "David Wang", phone: "(321) 555-0789", source: "Phone", status: "Won", score: 98, time: "6 hr ago" },
];

const APPOINTMENTS = [
  { id: 1, time: "9:00 AM", patient: "Sarah Mitchell", provider: "Dr. Hayes", type: "Cleaning", status: "Confirmed", room: "Op 1" },
  { id: 2, time: "9:30 AM", patient: "Mark Johnson", provider: "Dr. Hayes", type: "Crown Prep", status: "Confirmed", room: "Op 2" },
  { id: 3, time: "10:00 AM", patient: "Emily Chen", provider: "Dr. Patel", type: "Exam", status: "Unconfirmed", room: "Op 3" },
  { id: 4, time: "10:30 AM", patient: "Robert Kim", provider: "Dr. Hayes", type: "Filling", status: "Confirmed", room: "Op 1" },
  { id: 5, time: "11:00 AM", patient: "Lisa Patel", provider: "Dr. Patel", type: "Cleaning", status: "No-Show Risk", room: "Op 2" },
  { id: 6, time: "1:00 PM", patient: "James Rodriguez", provider: "Dr. Hayes", type: "Consultation", status: "Confirmed", room: "Op 3" },
  { id: 7, time: "2:00 PM", patient: "Amanda Foster", provider: "Dr. Patel", type: "Root Canal", status: "Confirmed", room: "Op 1" },
];

const REVIEWS = [
  { id: 1, name: "Patricia W.", rating: 5, text: "Dr. Hayes and the team were absolutely wonderful. The AI scheduling made it so easy to book.", platform: "Google", responded: true, time: "1 hr ago" },
  { id: 2, name: "Thomas R.", rating: 4, text: "Great experience overall. Minimal wait time. Would recommend to friends and family.", platform: "Google", responded: true, time: "3 hr ago" },
  { id: 3, name: "Jennifer L.", rating: 5, text: "Best dental experience I have ever had. The entire process from booking to checkout was seamless.", platform: "Yelp", responded: false, time: "5 hr ago" },
  { id: 4, name: "Carlos M.", rating: 2, text: "Had to wait 20 minutes past my appointment time. Staff was friendly but scheduling needs work.", platform: "Google", responded: true, time: "1 day ago" },
  { id: 5, name: "Michelle K.", rating: 5, text: "Absolutely love this practice. They even sent me a reminder text the day before.", platform: "Google", responded: true, time: "2 days ago" },
];

const AUTOMATIONS = [
  { id: 1, name: "New Lead Intake", status: "success", trigger: "GHL Webhook", time: "2 min ago", duration: "1.2s" },
  { id: 2, name: "Appointment Confirmation", status: "success", trigger: "GHL Webhook", time: "14 min ago", duration: "0.8s" },
  { id: 3, name: "Review Request", status: "success", trigger: "FORGE", time: "1 hr ago", duration: "2.1s" },
  { id: 4, name: "Missed Call Text-Back", status: "success", trigger: "GHL Webhook", time: "1 hr ago", duration: "1.5s" },
  { id: 5, name: "48hr Reminder", status: "success", trigger: "Scheduled", time: "2 hr ago", duration: "0.9s" },
  { id: 6, name: "No-Show Recovery", status: "failed", trigger: "Scheduled", time: "3 hr ago", duration: "4.2s" },
  { id: 7, name: "Daily Dashboard Update", status: "success", trigger: "Cron 6AM", time: "6 hr ago", duration: "3.8s" },
  { id: 8, name: "Review AI Response", status: "success", trigger: "ECHO", time: "6 hr ago", duration: "2.4s" },
  { id: 9, name: "Lead Scoring", status: "success", trigger: "FORGE", time: "7 hr ago", duration: "0.6s" },
  { id: 10, name: "Invoice Follow-Up", status: "retrying", trigger: "Scheduled", time: "8 hr ago", duration: "5.1s" },
];

const healthTrend = [
  { day: "Mon", score: 82 }, { day: "Tue", score: 84 }, { day: "Wed", score: 81 },
  { day: "Thu", score: 86 }, { day: "Fri", score: 85 }, { day: "Sat", score: 88 }, { day: "Sun", score: 87 },
];

const leadTrend = [
  { day: "Mon", leads: 18 }, { day: "Tue", leads: 24 }, { day: "Wed", leads: 21 },
  { day: "Thu", leads: 28 }, { day: "Fri", leads: 32 }, { day: "Sat", leads: 12 }, { day: "Sun", leads: 7 },
];

const revenueTrend = [
  { wk: "W1", revenue: 42000 }, { wk: "W2", revenue: 48000 }, { wk: "W3", revenue: 45000 }, { wk: "W4", revenue: 52000 },
];

function HealthGauge({ score }) {
  const radius = 80;
  const stroke = 10;
  const circumference = Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color = score >= 80 ? "#00e676" : score >= 50 ? "#ffd600" : "#ff1744";

  return (
    <div className="relative w-[200px] h-[120px] mx-auto">
      <svg width="200" height="120" viewBox="0 0 200 120">
        <path d={`M 20 110 A ${radius} ${radius} 0 0 1 180 110`} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={stroke} strokeLinecap="round" />
        <path d={`M 20 110 A ${radius} ${radius} 0 0 1 180 110`} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round"
          strokeDasharray={circumference} strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 1.5s ease, stroke 0.5s ease", filter: `drop-shadow(0 0 8px ${color}40)` }} />
      </svg>
      <div className="absolute left-1/2 bottom-2 -translate-x-1/2 text-center">
        <div className="font-mono text-[42px] font-extrabold leading-none tracking-tight" style={{ color, letterSpacing: -2 }}>{score}</div>
        <div className="text-[10px] text-slate-400 tracking-[0.3em] uppercase mt-1">Health Score</div>
      </div>
    </div>
  );
}

function StatusDot({ status }) {
  const colors = { active: "bg-green-400 shadow-green-400/60", inactive: "bg-slate-700", warning: "bg-yellow-400", critical: "bg-red-500" };
  const c = colors[status] || colors.inactive;
  return (
    <span className={`inline-block w-2 h-2 rounded-full ${c} ${status === "active" ? "shadow-[0_0_6px]" : ""}`} />
  );
}

function LeadBadge({ status }) {
  const map = {
    "New": "bg-slate-800 text-blue-400",
    "Contacted": "bg-slate-800 text-sky-400",
    "Appointment Booked": "bg-green-900 text-green-300",
    "Showed": "bg-green-900 text-green-500",
    "No-Show": "bg-red-950 text-red-400",
    "Won": "bg-emerald-900 text-emerald-400",
    "Lost": "bg-red-950 text-red-500",
  };
  const c = map[status] || map["New"];
  return <span className={`px-2 py-[3px] rounded text-[11px] font-semibold whitespace-nowrap ${c}`}>{status}</span>;
}

function ApptBadge({ status }) {
  const map = {
    "Confirmed": { bg: "#064e3b", color: "#34d399" },
    "Unconfirmed": { bg: "#422006", color: "#fbbf24" },
    "No-Show Risk": { bg: "#450a0a", color: "#f87171" },
    "Completed": { bg: "#1e293b", color: "#94a3b8" },
  };
  const s = map[status] || map["Confirmed"];
  return <span style={{ padding: "3px 10px", borderRadius: 4, fontSize: 11, fontWeight: 600, background: s.bg, color: s.color, whiteSpace: "nowrap" }}>{status}</span>;
}

function Stars({ rating }) {
  return <span style={{ color: "#fbbf24", fontSize: 13, letterSpacing: 1 }}>{"★".repeat(rating)}{"☆".repeat(5 - rating)}</span>;
}

// Style constants are now defined inside the component (theme-aware)

export default function NexusDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [time, setTime] = useState(new Date());
  const [animatedScore, setAnimatedScore] = useState(0);
  const [showSnackbar, setShowSnackbar] = useState(false);
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('demoUser');
    return stored ? JSON.parse(stored) : null;
  });
  const [avatarMenuOpen, setAvatarMenuOpen] = useState(false);
  const avatarRef = useRef(null);
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');

  useEffect(() => {
    if (theme === 'light') {
      document.body.style.background = '#f8fafc';
      document.body.style.color = '#0f172a';
    } else {
      document.body.style.background = '#080c14';
      document.body.style.color = '#e2e8f0';
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  function toggleTheme() {
    setTheme(t => t === 'dark' ? 'light' : 'dark');
  }

  const isLight = theme === 'light';
  const T = {
    bg: isLight ? '#f1f5f9' : '#080c14',
    shellBg: isLight
      ? 'radial-gradient(circle at 8% 8%, rgba(56,189,248,0.16), transparent 24%), radial-gradient(circle at 88% 4%, rgba(124,58,237,0.12), transparent 22%), linear-gradient(180deg, #f8fbff 0%, #edf3fb 100%)'
      : 'radial-gradient(circle at 8% 8%, rgba(56,189,248,0.14), transparent 24%), radial-gradient(circle at 88% 4%, rgba(124,58,237,0.18), transparent 22%), linear-gradient(180deg, #060816 0%, #0a1020 55%, #060816 100%)',
    text: isLight ? '#0f172a' : '#e2e8f0',
    textMuted: isLight ? '#475569' : '#94a3b8',
    textFaint: isLight ? '#94a3b8' : '#475569',
    cardBg: isLight ? 'linear-gradient(180deg, rgba(255,255,255,0.98) 0%, rgba(248,250,252,0.96) 100%)' : 'linear-gradient(180deg, rgba(15,23,42,0.9) 0%, rgba(13,19,33,0.98) 100%)',
    cardBorder: isLight ? '1px solid rgba(148,163,184,0.18)' : '1px solid rgba(255,255,255,0.08)',
    cardShadow: isLight ? '0 20px 55px rgba(15,23,42,0.08), inset 0 1px 0 rgba(255,255,255,0.78)' : '0 24px 65px rgba(2,6,23,0.42), inset 0 1px 0 rgba(255,255,255,0.05)',
    navBg: isLight ? 'rgba(255,255,255,0.74)' : 'rgba(8,12,20,0.72)',
    navBorder: isLight ? '1px solid rgba(148,163,184,0.18)' : '1px solid rgba(255,255,255,0.08)',
    navTitle: isLight ? '#1e293b' : '#fff',
    rowHover: isLight ? 'rgba(14,165,233,0.06)' : 'rgba(148,163,184,0.08)',
    tableBorder: isLight ? '1px solid rgba(148,163,184,0.14)' : '1px solid rgba(255,255,255,0.08)',
    tableHeadBg: isLight ? 'rgba(248,250,252,0.92)' : 'rgba(15,23,42,0.88)',
    tableWrapBg: isLight ? 'rgba(255,255,255,0.68)' : 'rgba(15,23,42,0.42)',
    tableCellBorder: isLight ? '1px solid rgba(226,232,240,0.9)' : '1px solid rgba(255,255,255,0.04)',
    tableCellText: isLight ? '#334155' : '#cbd5e1',
    dropdownBg: isLight ? '#ffffff' : '#0f172a',
    dropdownBorder: isLight ? '#e2e8f0' : '#334155',
    dropdownHover: isLight ? '#f1f5f9' : '#1e293b',
    dropdownText: isLight ? '#1e293b' : '#e2e8f0',
    titleColor: isLight ? '#0f172a' : '#fff',
    subCardBg: isLight ? 'rgba(248,250,252,0.86)' : 'rgba(10,15,26,0.86)',
    reviewBg: isLight ? 'rgba(248,250,252,0.86)' : 'rgba(255,255,255,0.03)',
    reviewBorder: isLight ? '1px solid rgba(148,163,184,0.14)' : '1px solid rgba(255,255,255,0.05)',
    reviewBorderBad: isLight ? '1px solid rgba(248,113,113,0.4)' : '1px solid rgba(248,113,113,0.2)',
    layerBgActive: isLight ? 'rgba(0,0,0,0.02)' : 'rgba(255,255,255,0.03)',
    layerBgInactive: isLight ? 'rgba(0,0,0,0.01)' : 'rgba(255,255,255,0.01)',
    layerBorderInactive: isLight ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.04)',
    layerBorderTopInactive: isLight ? '#e2e8f0' : '#1e293b',
    progressBg: isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.06)',
    footerBorder: isLight ? '1px solid #e2e8f0' : '1px solid rgba(255,255,255,0.04)',
    footerText: isLight ? '#94a3b8' : '#334155',
    tooltipBg: isLight ? '#ffffff' : '#0d1321',
    tooltipBorder: isLight ? '1px solid #e2e8f0' : '1px solid rgba(255,255,255,0.1)',
    tooltipColor: isLight ? '#0f172a' : '#e2e8f0',
    viewAllBtn: isLight ? '1px solid #e2e8f0' : '1px solid rgba(255,255,255,0.1)',
    inactiveNumColor: isLight ? '#94a3b8' : '#334155',
    divider: isLight ? '#e2e8f0' : '#334155',
    tabRailBg: isLight ? 'rgba(241,245,249,0.9)' : 'rgba(15,23,42,0.68)',
    tabRailBorder: isLight ? '1px solid rgba(148,163,184,0.16)' : '1px solid rgba(255,255,255,0.08)',
    tabActiveBg: isLight ? 'linear-gradient(135deg, rgba(14,165,233,0.16), rgba(124,58,237,0.14))' : 'linear-gradient(135deg, rgba(56,189,248,0.18), rgba(124,58,237,0.2))',
    tabActiveText: isLight ? '#0f172a' : '#e2e8f0',
    chartGrid: isLight ? 'rgba(148,163,184,0.16)' : 'rgba(148,163,184,0.12)',
  };
  const card = {
    background: T.cardBg,
    border: T.cardBorder,
    borderRadius: 24,
    padding: 24,
    boxShadow: T.cardShadow,
    backdropFilter: 'blur(18px)',
    position: 'relative',
    overflow: 'hidden',
  };
  const sectionTitle = {
    fontSize: 10,
    fontWeight: 800,
    letterSpacing: 3,
    textTransform: 'uppercase',
    color: T.textFaint,
    marginBottom: 18,
  };
  const tableHead = {
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    color: T.textFaint,
    padding: '14px 16px',
    borderBottom: T.tableBorder,
    textAlign: 'left',
    background: T.tableHeadBg,
  };
  const tableCell = {
    padding: '14px 16px',
    fontSize: 13,
    color: T.tableCellText,
    borderBottom: T.tableCellBorder,
  };
  const viewAllButton = {
    background: T.subCardBg,
    border: T.viewAllBtn,
    color: T.textMuted,
    padding: '7px 12px',
    borderRadius: 999,
    fontSize: 10,
    cursor: 'pointer',
    fontFamily: 'inherit',
    fontWeight: 700,
    letterSpacing: 1,
    textTransform: 'uppercase',
  };
  const summaryStat = {
    minWidth: 88,
    padding: '10px 12px',
    borderRadius: 16,
    background: T.subCardBg,
    border: T.tableBorder,
    textAlign: 'center',
  };
  const tableFrame = {
    overflowX: 'auto',
    borderRadius: 18,
    border: T.tableBorder,
    background: T.tableWrapBg,
  };
  const chartPanel = {
    background: T.subCardBg,
    border: T.tableBorder,
    borderRadius: 18,
    padding: '12px 14px 6px',
  };

  // Close dropdown on outside click
  useEffect(() => {
    if (!avatarMenuOpen) return;
    function handleClick(e) {
      if (avatarRef.current && !avatarRef.current.contains(e.target)) {
        setAvatarMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [avatarMenuOpen]);

  function handleLogout() {
    localStorage.removeItem('demoUser');
    setUser(null);
    setAvatarMenuOpen(false);
    // Optionally redirect to login page
    window.location.reload();
  }

  function handleProfileClick() {
    setAvatarMenuOpen(false);
    setShowEditProfile(true);
  }

  function handleProfileSave(updated) {
    // updated already contains the final avatar_url from Supabase (handled in EditProfile)
    const newUser = { ...user, ...updated };
    setUser(newUser);
    localStorage.setItem('demoUser', JSON.stringify(newUser));
    setShowEditProfile(false);
  }

  function handleProfileCancel() {
    setShowEditProfile(false);
  }

  // Show snackbar if login was just successful
  useEffect(() => {
    if (localStorage.getItem('showDashboardSnackbar')) {
      setShowSnackbar(true);
      setTimeout(() => setShowSnackbar(false), 3000);
      localStorage.removeItem('showDashboardSnackbar');
    }
  }, []);

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 60000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    let start = 0;
    const target = 87;
    const step = () => {
      start += 1;
      setAnimatedScore(Math.min(start, target));
      if (start < target) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, []);

  const activeLayers = LAYERS.filter(l => l.status === "active");
  const successRate = Math.round((AUTOMATIONS.filter(a => a.status === "success").length / AUTOMATIONS.length) * 100);

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "leads", label: "Leads" },
    { id: "schedule", label: "Schedule" },
    { id: "reviews", label: "Reviews" },
    { id: "automations", label: "Automations" },
    { id: "layers", label: "All Layers" },
  ];
  const activeTabMeta = {
    overview: {
      eyebrow: 'Command Center',
      title: 'Operations Overview',
      description: 'Monitor platform health, live layer performance, recent demand, and today\'s schedule from one control surface.',
      stats: [
        { label: 'Active Layers', value: String(activeLayers.length) },
        { label: 'Success Rate', value: `${successRate}%` },
        { label: 'Live Leads', value: String(LEADS.length) },
      ],
    },
    leads: {
      eyebrow: 'Vanguard',
      title: 'Lead Pipeline',
      description: 'Track inbound demand, source quality, and conversion momentum without leaving the command surface.',
      stats: [
        { label: 'This Week', value: '142' },
        { label: 'Capture Rate', value: '84%' },
        { label: 'Hot Leads', value: String(LEADS.filter(l => l.score >= 90).length) },
      ],
    },
    schedule: {
      eyebrow: 'Tempo',
      title: 'Schedule Operations',
      description: 'Review utilization, provider load, room assignments, and no-show risk in one operational timeline.',
      stats: [
        { label: 'Appointments', value: String(APPOINTMENTS.length) },
        { label: 'Utilization', value: '82%' },
        { label: 'Risk Flags', value: '1' },
      ],
    },
    reviews: {
      eyebrow: 'Echo',
      title: 'Reputation Signals',
      description: 'Watch review velocity, response coverage, and customer sentiment with clearer triage visibility.',
      stats: [
        { label: 'Average', value: '4.8★' },
        { label: 'Responses', value: '94%' },
        { label: 'New Reviews', value: String(REVIEWS.length) },
      ],
    },
    automations: {
      eyebrow: 'Forge',
      title: 'Automation Activity',
      description: 'Inspect workflow health, timing, and retry behavior while keeping operational throughput in focus.',
      stats: [
        { label: 'Total Runs', value: '1,847' },
        { label: 'Success Rate', value: `${successRate}%` },
        { label: 'Failures', value: '1' },
      ],
    },
    layers: {
      eyebrow: 'System Stack',
      title: 'All Layers',
      description: 'See the full platform footprint, layer maturity, and inactive opportunities in one stacked systems view.',
      stats: [
        { label: 'Total Layers', value: String(LAYERS.length) },
        { label: 'Active', value: String(activeLayers.length) },
        { label: 'Inactive', value: String(LAYERS.length - activeLayers.length) },
      ],
    },
  }[activeTab];


    // Modal overlay for EditProfile
    const modal = showEditProfile ? (
      <div style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        background: isLight ? "rgba(148, 163, 184, 0.32)" : "rgba(2, 6, 23, 0.62)",
        zIndex: 2000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backdropFilter: "blur(10px)"
      }}>
        <div style={{ position: "relative", zIndex: 2100, minWidth: 380, maxWidth: 'min(92vw, 520px)' }}>
          <EditProfile
            user={user}
            onSave={handleProfileSave}
            onCancel={handleProfileCancel}
          />
        </div>
        {/* Click outside to close */}
        <div
          style={{ position: "fixed", top: 0, left: 0, width: "100vw", height: "100vh", zIndex: 2001 }}
          onClick={handleProfileCancel}
        />
      </div>
    ) : null;

  return (
    <div style={{
      fontFamily: "'JetBrains Mono', 'SF Mono', 'Fira Code', monospace",
      background: T.shellBg,
      color: T.text,
      minHeight: "100vh",
      fontSize: 13,
      position: "relative",
      overflow: 'hidden',
    }}>
      <div style={{ position: 'fixed', top: -120, left: -80, width: 320, height: 320, borderRadius: '50%', background: isLight ? 'rgba(56,189,248,0.18)' : 'rgba(56,189,248,0.14)', filter: 'blur(80px)', pointerEvents: 'none' }} />
      <div style={{ position: 'fixed', top: 40, right: -40, width: 300, height: 300, borderRadius: '50%', background: isLight ? 'rgba(124,58,237,0.14)' : 'rgba(124,58,237,0.16)', filter: 'blur(90px)', pointerEvents: 'none' }} />
      {modal}
      {showSnackbar && (
        <div className="fixed top-8 left-1/2 z-[9999] -translate-x-1/2 flex items-center gap-3 px-8 py-5 rounded-2xl shadow-2xl border-4 border-cyan-400 bg-slate-900/95 animate-fade-in-up">
          <svg className="w-7 h-7 text-cyan-400 animate-bounce" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2.5" fill="#22d3ee" /><path stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" d="M9.5 12l2 2 3-4" /></svg>
          <span className="text-cyan-100 font-extrabold text-lg tracking-wide drop-shadow">Welcome! Login successful.</span>
        </div>
      )}
      <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />

      <div style={{ maxWidth: 1600, margin: '0 auto', padding: '24px', display: 'flex', gap: 22, alignItems: 'flex-start', flexWrap: 'wrap', position: 'relative', zIndex: 1 }}>
        <aside style={{ ...card, flex: '0 0 280px', minWidth: 260, maxWidth: 290, padding: 22, position: 'sticky', top: 24, alignSelf: 'flex-start' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 22 }}>
            <div style={{
              width: 46,
              height: 35,
              borderRadius: 8,
              background: 'linear-gradient(135deg, #7c3aed, #2563eb)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              boxShadow: isLight ? '0 12px 30px rgba(37,99,235,0.16)' : '0 16px 34px rgba(37,99,235,0.24)'
            }}>
              <img src="/assets/logo.png" alt="Logo" style={{ objectFit: 'contain', display: 'block' }} />
            </div>
            <div>
              <div style={{ fontSize: 16, fontWeight: 800, color: T.navTitle, letterSpacing: 2.4 }}>NEXUS</div>
              <div style={{ fontSize: 9, color: T.textFaint, letterSpacing: 3, textTransform: 'uppercase' }}>Catalyst AI Command Center</div>
            </div>
          </div>

          <div style={{ padding: 16, borderRadius: 20, background: T.subCardBg, border: T.tableBorder, marginBottom: 18 }}>
            <div style={{ ...sectionTitle, marginBottom: 12 }}>System Pulse</div>
            <div style={{ fontSize: 34, fontWeight: 800, color: T.titleColor, lineHeight: 1 }}>{animatedScore}</div>
            <div style={{ fontSize: 11, color: T.textMuted, marginTop: 6 }}>Health score with {successRate}% automation uptime.</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 14 }}>
              <div style={summaryStat}>
                <div style={{ fontSize: 16, fontWeight: 700, color: T.titleColor }}>{activeLayers.length}</div>
                <div style={{ fontSize: 9, color: T.textFaint, letterSpacing: 1.2 }}>ACTIVE</div>
              </div>
              <div style={summaryStat}>
                <div style={{ fontSize: 16, fontWeight: 700, color: '#60a5fa' }}>{LEADS.length}</div>
                <div style={{ fontSize: 9, color: T.textFaint, letterSpacing: 1.2 }}>LEADS</div>
              </div>
            </div>
          </div>

          <div style={{ ...sectionTitle, marginBottom: 12 }}>Navigation</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 18 }}>
            {tabs.map(t => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                  padding: '12px 14px',
                  borderRadius: 16,
                  border: activeTab === t.id ? 'none' : T.tabRailBorder,
                  background: activeTab === t.id ? T.tabActiveBg : T.subCardBg,
                  color: activeTab === t.id ? T.tabActiveText : T.textMuted,
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: 1,
                  textTransform: 'uppercase',
                  boxShadow: activeTab === t.id ? (isLight ? '0 10px 24px rgba(14,165,233,0.12)' : '0 14px 24px rgba(2,6,23,0.22)') : 'none',
                }}
              >
                <span>{t.label}</span>
                <span style={{ opacity: activeTab === t.id ? 1 : 0.45 }}>0{tabs.findIndex(tab => tab.id === t.id) + 1}</span>
              </button>
            ))}
          </div>

          <div style={{ paddingTop: 16, borderTop: T.footerBorder, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ fontSize: 10, color: T.footerText, letterSpacing: 2 }}>NEXUS v1.0</div>
            <div style={{ fontSize: 10, color: T.textFaint, lineHeight: 1.7 }}>Data refreshes every 60 seconds and remains synced with the operational dashboard state.</div>
          </div>
        </aside>

        <main style={{ flex: '1 1 980px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 20 }}>
          <section style={{ ...card, padding: 24, overflow: 'visible', zIndex: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'stretch', gap: 18, flexWrap: 'wrap', overflow: 'visible' }}>
              <div style={{ flex: '1 1 520px', minWidth: 0 }}>
                <div style={sectionTitle}>{activeTabMeta.eyebrow}</div>
                <div style={{ fontSize: 28, fontWeight: 800, color: T.titleColor, lineHeight: 1.1, marginBottom: 6 }}>{activeTabMeta.title.replace('Operations Overview', 'Overview')}</div>
                {/* Shortened description for compactness */}
                <div style={{ fontSize: 12, color: T.textMuted, lineHeight: 1.5, maxWidth: 520 }}>
                  Platform health, live layers, and demand at a glance.
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 12 }}>
                  {activeTabMeta.stats.map(stat => (
                    <div key={stat.label} style={{ ...summaryStat, minWidth: 110, textAlign: 'left', padding: '10px 12px' }}>
                      <div style={{ fontSize: 16, fontWeight: 800, color: T.titleColor, marginBottom: 2 }}>{stat.value}</div>
                      <div style={{ fontSize: 9, color: T.textFaint, letterSpacing: 1.5 }}>{stat.label.toUpperCase()}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ flex: '0 1 340px', minWidth: 280, display: 'grid', gap: 12 }}>
                <div style={{ padding: 16, borderRadius: 20, background: T.subCardBg, border: T.tableBorder }}>
                  <div style={{ fontSize: 10, color: T.textFaint, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 6 }}>Live Timestamp</div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: T.titleColor }}>{time.toLocaleString("en-US", { weekday: "long", month: "short", day: "numeric" })}</div>
                  <div style={{ fontSize: 12, color: T.textMuted, marginTop: 4 }}>{time.toLocaleString("en-US", { hour: "numeric", minute: "2-digit" })}</div>
                </div>

                <div style={{ padding: 16, borderRadius: 20, background: T.subCardBg, border: T.tableBorder, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
                  <div>
                    <div style={{ fontSize: 10, color: T.textFaint, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 6 }}>Operator</div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: T.titleColor }}>{user && user.full_name ? user.full_name : 'User'}</div>
                    <div style={{ fontSize: 11, color: T.textMuted, marginTop: 4 }}>Command access active</div>
                  </div>
                  <div ref={avatarRef} style={{ position: 'relative', zIndex: avatarMenuOpen ? 30 : 'auto' }}>
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #059669, #0d9488)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        overflow: 'hidden',
                        cursor: 'pointer',
                        border: avatarMenuOpen ? '2px solid #22d3ee' : 'none',
                        boxShadow: avatarMenuOpen ? '0 0 0 2px #0e7490' : (isLight ? '0 8px 20px rgba(15,23,42,0.08)' : '0 10px 20px rgba(2,6,23,0.24)'),
                        transition: 'border 0.2s, box-shadow 0.2s'
                      }}
                      onClick={() => setAvatarMenuOpen(v => !v)}
                      title={user && user.full_name ? user.full_name : 'User'}
                    >
                      <img
                        src={user && user.avatar_url ? user.avatar_url : '/assets/default_avatar.png'}
                        alt="User Avatar"
                        style={{ width: 44, height: 44, objectFit: 'cover', borderRadius: '50%' }}
                      />
                    </div>
                    {avatarMenuOpen && (
                      <div
                        style={{
                          position: 'absolute',
                          right: 0,
                          top: 52,
                          minWidth: 180,
                          background: T.dropdownBg,
                          border: `1px solid ${T.dropdownBorder}`,
                          borderRadius: 10,
                          boxShadow: '0 8px 32px 0 rgba(0,0,0,0.25)',
                          zIndex: 3000,
                          padding: '8px 0'
                        }}
                      >
                        <button
                          style={{
                            width: '100%',
                            background: 'none',
                            border: 'none',
                            color: T.dropdownText,
                            fontWeight: 600,
                            fontSize: 14,
                            padding: '10px 20px',
                            textAlign: 'left',
                            cursor: 'pointer',
                            borderRadius: 6,
                            transition: 'background 0.15s',
                          }}
                          onMouseOver={e => e.currentTarget.style.background = T.dropdownHover}
                          onMouseOut={e => e.currentTarget.style.background = 'transparent'}
                          onClick={handleProfileClick}
                        >
                          Profile
                        </button>
                        <button
                          style={{
                            width: '100%',
                            background: 'none',
                            border: 'none',
                            color: T.dropdownText,
                            fontWeight: 600,
                            fontSize: 14,
                            padding: '10px 20px',
                            textAlign: 'left',
                            cursor: 'pointer',
                            borderRadius: 6,
                            transition: 'background 0.15s',
                          }}
                          onMouseOver={e => e.currentTarget.style.background = T.dropdownHover}
                          onMouseOut={e => e.currentTarget.style.background = 'transparent'}
                          onClick={() => { setAvatarMenuOpen(false); }}
                        >
                          Settings
                        </button>
                        <div style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                          <span
                            style={{
                              flex: 1,
                              color: '#38bdf8',
                              fontWeight: 600,
                              fontSize: 14,
                              padding: '10px 20px',
                              textAlign: 'left',
                              borderRadius: 6,
                              userSelect: 'none',
                            }}
                          >
                            Theme
                          </span>
                          <label style={{ display: 'flex', alignItems: 'center', marginRight: 16, marginLeft: 4, cursor: 'pointer', userSelect: 'none' }}>
                            <input
                              type="checkbox"
                              checked={theme === 'dark'}
                              onChange={toggleTheme}
                              style={{ display: 'none' }}
                            />
                            <span style={{
                              width: 36,
                              height: 20,
                              borderRadius: 12,
                              background: theme === 'dark' ? '#334155' : '#cbd5e1',
                              position: 'relative',
                              display: 'inline-block',
                              transition: 'background 0.2s',
                            }}>
                              <span style={{
                                position: 'absolute',
                                left: theme === 'dark' ? 18 : 2,
                                top: 2,
                                width: 16,
                                height: 16,
                                borderRadius: '50%',
                                background: theme === 'dark' ? '#38bdf8' : '#fbbf24',
                                boxShadow: '0 1px 4px #0002',
                                transition: 'left 0.2s, background 0.2s',
                                display: 'block',
                              }} />
                            </span>
                          </label>
                        </div>
                        <div style={{ borderTop: `1px solid ${T.divider}`, margin: '8px 0' }} />
                        <button
                          onClick={handleLogout}
                          style={{
                            width: '100%',
                            background: 'none',
                            border: 'none',
                            color: '#f87171',
                            fontWeight: 700,
                            fontSize: 14,
                            padding: '10px 20px',
                            textAlign: 'left',
                            cursor: 'pointer',
                            borderRadius: 6,
                            transition: 'background 0.15s',
                          }}
                          onMouseOver={e => e.currentTarget.style.background = T.dropdownHover}
                          onMouseOut={e => e.currentTarget.style.background = 'transparent'}
                        >
                          Log out
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>

        {/* OVERVIEW TAB */}
        {activeTab === "overview" && (
          <div style={{ display: 'grid', gap: 20 }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.28fr) minmax(320px, 0.92fr)', gap: 20, alignItems: 'stretch' }}>
              <section style={{ ...card, padding: 24 }}>
                {/* Move text above the two columns for compactness */}
                <div style={{ marginBottom: 10 }}>
                  <div style={sectionTitle}>System Health</div>
                  <div style={{ fontSize: 22, fontWeight: 800, color: T.titleColor, lineHeight: 1.1, marginBottom: 4 }}>Platform signal and operational demand in one glance.</div>
                  <div style={{ fontSize: 12, color: T.textMuted, lineHeight: 1.5 }}>The command center now emphasizes platform health first, then layers and operational queues below it.</div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(240px, 290px) minmax(0, 1fr)', gap: 20, alignItems: 'center' }}>
                  <div style={{ padding: 14, borderRadius: 22, background: T.subCardBg, border: T.tableBorder }}>
                    <HealthGauge score={animatedScore} />
                    <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 8, flexWrap: 'nowrap' }}>
                      <div style={{ ...summaryStat, minWidth: 80 }}>
                        <div style={{ fontSize: 16, fontWeight: 700, color: T.titleColor }}>5</div>
                        <div style={{ fontSize: 9, color: T.textFaint, letterSpacing: 2 }}>ACTIVE</div>
                      </div>
                      <div style={{ ...summaryStat, minWidth: 80 }}>
                        <div style={{ fontSize: 16, fontWeight: 700, color: T.inactiveNumColor }}>8</div>
                        <div style={{ fontSize: 9, color: T.textFaint, letterSpacing: 2 }}>INACTIVE</div>
                      </div>
                      <div style={{ ...summaryStat, minWidth: 80, padding: '8px 0', background: T.subCardBg, border: T.tableBorder, fontSize: 13 }}>
                        <span style={{ fontSize: 15, fontWeight: 700, color: '#2add42' }}>{successRate}%</span>
                        <span style={{ display: 'block', fontSize: 9, color: T.textFaint, letterSpacing: 1.2, marginTop: 2 }}>UPTIME</span>
                      </div>
                    </div>
                  </div>
                  <div style={{ ...chartPanel, height: 200, display: 'flex', flexDirection: 'column', justifyContent: 'flex-start' }}>
                    <div style={{ ...sectionTitle, marginBottom: 8 }}>7-Day Health Trend</div>
                    <div style={{ flex: 1, minHeight: 0 }}>
                      <ResponsiveContainer width="100%" height={170}>
                        <AreaChart data={healthTrend} margin={{ top: 8, right: 6, left: -18, bottom: 0 }}>
                          <defs>
                            <linearGradient id="healthGrad" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#00e676" stopOpacity={0.3} />
                              <stop offset="100%" stopColor="#00e676" stopOpacity={0} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid stroke={T.chartGrid} vertical={false} strokeDasharray="4 4" />
                          <XAxis dataKey="day" tick={{ fontSize: 10, fill: T.textFaint }} axisLine={false} tickLine={false} />
                          <YAxis domain={[70, 100]} hide />
                          <Tooltip cursor={{ stroke: T.chartGrid, strokeWidth: 1 }} contentStyle={{ background: T.tooltipBg, border: T.tooltipBorder, borderRadius: 12, fontSize: 12, color: T.tooltipColor }} />
                          <Area type="monotone" dataKey="score" stroke="#00e676" fill="url(#healthGrad)" strokeWidth={3} dot={false} activeDot={{ r: 4, fill: '#00e676', stroke: isLight ? '#ffffff' : '#0f172a', strokeWidth: 2 }} />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              </section>

              <section style={{ display: 'grid', gap: 14 }}>
                {[
                  { label: 'Leads This Week', value: '142', change: '+18%', color: '#60a5fa', icon: '☎' },
                  { label: 'Appointments Today', value: '7', change: '82% util', color: '#4ade80', icon: '◷' },
                  { label: 'Review Average', value: '4.8★', change: '+0.2', color: '#fbbf24', icon: '◐' },
                  { label: 'Automations Run', value: '1,847', change: '96% success', color: '#a78bfa', icon: '⚡' },
                ].reduce((rows, item, index, arr) => {
                  if (index % 2 === 0) rows.push(arr.slice(index, index + 2));
                  return rows;
                }, []).map((row, index) => (
                  <div key={index} style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 14 }}>
                    {row.map(k => (
                      <div key={k.label} style={{ ...card, minHeight: 170, padding: '22px 20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
                          <div style={{ fontSize: 9, color: T.textFaint, letterSpacing: 2, textTransform: 'uppercase', lineHeight: 1.6, maxWidth: 108 }}>{k.label}</div>
                          <div style={{ width: 38, height: 38, borderRadius: 14, background: T.subCardBg, border: T.tableBorder, display: 'flex', alignItems: 'center', justifyContent: 'center', color: k.color, fontSize: 17 }}>{k.icon}</div>
                        </div>
                        <div>
                          <div style={{ fontSize: 30, fontWeight: 800, color: T.titleColor, lineHeight: 1, marginBottom: 8 }}>{k.value}</div>
                          <div style={{ fontSize: 11, color: k.color, fontWeight: 700 }}>{k.change}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </section>
            </div>

            <section style={{ ...card, padding: 22 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <div style={sectionTitle}>Active Layers</div>
                <div style={{ fontSize: 10, color: T.textFaint, letterSpacing: 2 }}>LIVE STACK</div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
                {activeLayers.map(l => (
                  <div key={l.id} style={{
                    ...card,
                    borderTop: `3px solid ${l.color}`,
                    padding: 20,
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ fontSize: 16, color: l.color }}>{l.icon}</span>
                        <span style={{ fontSize: 12, fontWeight: 700, color: T.titleColor, letterSpacing: 1 }}>{l.name}</span>
                      </div>
                      <StatusDot status={l.status} />
                    </div>
                    <div style={{ fontSize: 10, color: T.textFaint, marginBottom: 8 }}>{l.type}</div>
                    <div style={{ fontSize: 13, color: l.color, fontWeight: 600 }}>{l.metric}</div>
                    <div style={{ marginTop: 8, height: 4, borderRadius: 2, background: T.progressBg, overflow: 'hidden' }}>
                      <div style={{ height: '100%', borderRadius: 2, background: l.color, width: `${l.score}%`, transition: 'width 1s ease' }} />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.05fr) minmax(0, 0.95fr)', gap: 20 }}>
              <section style={card}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <div style={sectionTitle}>Recent Leads</div>
                  <button onClick={() => setActiveTab('leads')} style={viewAllButton}>View All</button>
                </div>
                <div style={tableFrame}>
                  <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                      <tr>
                        <th style={tableHead}>Name</th>
                        <th style={tableHead}>Source</th>
                        <th style={tableHead}>Status</th>
                        <th style={tableHead}>Time</th>
                      </tr>
                    </thead>
                    <tbody>
                      {LEADS.slice(0, 5).map(l => (
                        <tr key={l.id} style={{ transition: 'background 0.2s' }} onMouseEnter={e => e.currentTarget.style.background = T.rowHover} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                          <td style={{ ...tableCell, color: T.titleColor, fontWeight: 600 }}>{l.name}</td>
                          <td style={tableCell}>{l.source}</td>
                          <td style={tableCell}><LeadBadge status={l.status} /></td>
                          <td style={{ ...tableCell, color: T.textFaint, fontSize: 11 }}>{l.time}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <section style={card}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <div style={sectionTitle}>Today's Schedule</div>
                  <button onClick={() => setActiveTab('schedule')} style={viewAllButton}>View All</button>
                </div>
                <div style={tableFrame}>
                  <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                      <tr>
                        <th style={tableHead}>Time</th>
                        <th style={tableHead}>Patient</th>
                        <th style={tableHead}>Type</th>
                        <th style={tableHead}>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {APPOINTMENTS.slice(0, 5).map(a => (
                        <tr key={a.id} onMouseEnter={e => e.currentTarget.style.background = T.rowHover} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                          <td style={{ ...tableCell, fontWeight: 600, color: T.textMuted }}>{a.time}</td>
                          <td style={{ ...tableCell, color: T.titleColor }}>{a.patient}</td>
                          <td style={tableCell}>{a.type}</td>
                          <td style={tableCell}><ApptBadge status={a.status} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          </div>
        )}

        {/* LEADS TAB */}
        {activeTab === "leads" && (
          <div style={card}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <div style={sectionTitle}>All Leads (VANGUARD)</div>
              <div style={{ display: "flex", gap: 8 }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginRight: 16 }}>
                  <div style={summaryStat}>
                    <div style={{ fontSize: 20, fontWeight: 800, color: "#60a5fa" }}>142</div>
                    <div style={{ fontSize: 9, color: T.textFaint, letterSpacing: 1 }}>THIS WEEK</div>
                  </div>
                  <div style={summaryStat}>
                    <div style={{ fontSize: 20, fontWeight: 800, color: "#4ade80" }}>84%</div>
                    <div style={{ fontSize: 9, color: T.textFaint, letterSpacing: 1 }}>CAPTURE RATE</div>
                  </div>
                </div>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(280px, 320px)", gap: 18 }}>
              <div style={tableFrame}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr>
                    <th style={tableHead}>Name</th>
                    <th style={tableHead}>Phone</th>
                    <th style={tableHead}>Source</th>
                    <th style={tableHead}>Score</th>
                    <th style={tableHead}>Status</th>
                    <th style={tableHead}>Time</th>
                  </tr>
                </thead>
                <tbody>
                  {LEADS.map(l => (
                    <tr key={l.id}
                      onMouseEnter={e => e.currentTarget.style.background = T.rowHover}
                      onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                      <td style={{ ...tableCell, color: T.titleColor, fontWeight: 600 }}>{l.name}</td>
                      <td style={{ ...tableCell, fontSize: 12, color: T.textMuted }}>{l.phone}</td>
                      <td style={tableCell}>{l.source}</td>
                      <td style={tableCell}>
                        <span style={{ color: l.score >= 80 ? "#4ade80" : l.score >= 60 ? "#fbbf24" : "#f87171", fontWeight: 700 }}>{l.score}</span>
                      </td>
                      <td style={tableCell}><LeadBadge status={l.status} /></td>
                      <td style={{ ...tableCell, color: T.textFaint, fontSize: 11 }}>{l.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              </div>
              <div>
                <div style={{ ...card, padding: 18, marginBottom: 12 }}>
                  <div style={{ ...sectionTitle, fontSize: 10 }}>Lead Trend (7 Days)</div>
                  <div style={chartPanel}>
                  <ResponsiveContainer width="100%" height={150}>
                    <BarChart data={leadTrend} margin={{ top: 10, right: 4, left: -20, bottom: 0 }}>
                      <CartesianGrid stroke={T.chartGrid} vertical={false} strokeDasharray="4 4" />
                      <XAxis dataKey="day" tick={{ fontSize: 10, fill: T.textFaint }} axisLine={false} tickLine={false} />
                      <YAxis hide />
                      <Tooltip cursor={{ fill: isLight ? 'rgba(14,165,233,0.05)' : 'rgba(148,163,184,0.08)' }} contentStyle={{ background: T.tooltipBg, border: T.tooltipBorder, borderRadius: 12, fontSize: 12, color: T.tooltipColor }} />
                      <Bar dataKey="leads" fill="#2563eb" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                  </div>
                </div>
                <div style={{ ...card, padding: 18 }}>
                  <div style={{ ...sectionTitle, fontSize: 10 }}>By Source</div>
                  {[{ src: "Phone", pct: 48, color: "#2563eb" }, { src: "Web Chat", pct: 28, color: "#7c3aed" }, { src: "Form", pct: 16, color: "#0891b2" }, { src: "SMS", pct: 8, color: "#059669" }].map(s => (
                    <div key={s.src} style={{ marginBottom: 8 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, marginBottom: 3 }}>
                        <span style={{ color: T.textMuted }}>{s.src}</span>
                        <span style={{ color: s.color, fontWeight: 600 }}>{s.pct}%</span>
                      </div>
                      <div style={{ height: 4, borderRadius: 2, background: T.progressBg }}>
                        <div style={{ height: "100%", borderRadius: 2, background: s.color, width: `${s.pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SCHEDULE TAB */}
        {activeTab === "schedule" && (
          <div style={card}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <div style={sectionTitle}>Today's Schedule (TEMPO)</div>
              <div style={{ display: "flex", gap: 16 }}>
                {[{ label: "Utilization", val: "82%", color: "#4ade80" }, { label: "No-Show Risk", val: "1", color: "#fbbf24" }, { label: "Open Slots", val: "3", color: "#60a5fa" }].map(s => (
                  <div key={s.label} style={summaryStat}>
                    <div style={{ fontSize: 20, fontWeight: 800, color: s.color }}>{s.val}</div>
                    <div style={{ fontSize: 9, color: T.textFaint, letterSpacing: 1 }}>{s.label.toUpperCase()}</div>
                  </div>
                ))}
              </div>
            </div>
            <div style={tableFrame}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={tableHead}>Time</th>
                  <th style={tableHead}>Patient</th>
                  <th style={tableHead}>Provider</th>
                  <th style={tableHead}>Type</th>
                  <th style={tableHead}>Room</th>
                  <th style={tableHead}>Status</th>
                </tr>
              </thead>
              <tbody>
                {APPOINTMENTS.map(a => (
                  <tr key={a.id}
                    onMouseEnter={e => e.currentTarget.style.background = T.rowHover}
                    onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                    <td style={{ ...tableCell, fontWeight: 700, color: T.titleColor, fontSize: 14 }}>{a.time}</td>
                    <td style={{ ...tableCell, color: T.text, fontWeight: 600 }}>{a.patient}</td>
                    <td style={{ ...tableCell, color: T.textMuted }}>{a.provider}</td>
                    <td style={tableCell}>{a.type}</td>
                    <td style={{ ...tableCell, color: T.textFaint }}>{a.room}</td>
                    <td style={tableCell}><ApptBadge status={a.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
          </div>
        )}

        {/* REVIEWS TAB */}
        {activeTab === "reviews" && (
          <div style={card}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <div style={sectionTitle}>Reputation (ECHO)</div>
              <div style={{ display: "flex", gap: 16 }}>
                {[{ label: "Average", val: "4.8★", color: "#fbbf24" }, { label: "Response Rate", val: "94%", color: "#4ade80" }, { label: "This Month", val: "23", color: "#a78bfa" }].map(s => (
                  <div key={s.label} style={summaryStat}>
                    <div style={{ fontSize: 20, fontWeight: 800, color: s.color }}>{s.val}</div>
                    <div style={{ fontSize: 9, color: T.textFaint, letterSpacing: 1 }}>{s.label.toUpperCase()}</div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {REVIEWS.map(r => (
                <div key={r.id} style={{
                  padding: 18, borderRadius: 18,
                  background: T.reviewBg,
                  border: r.rating <= 2 ? T.reviewBorderBad : T.reviewBorder,
                  boxShadow: isLight ? '0 10px 28px rgba(15,23,42,0.04)' : '0 12px 28px rgba(2,6,23,0.16)',
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <span style={{ fontWeight: 700, color: T.titleColor }}>{r.name}</span>
                      <Stars rating={r.rating} />
                      <span style={{ fontSize: 10, color: T.textFaint, padding: "2px 8px", background: T.progressBg, borderRadius: 4 }}>{r.platform}</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      {r.responded ? (
                        <span style={{ fontSize: 10, color: "#4ade80", fontWeight: 600 }}>✓ AI Responded</span>
                      ) : (
                        <span style={{ fontSize: 10, color: "#fbbf24", fontWeight: 600 }}>⏳ Pending</span>
                      )}
                      <span style={{ fontSize: 10, color: T.textFaint }}>{r.time}</span>
                    </div>
                  </div>
                  <p style={{ fontSize: 13, color: T.textMuted, lineHeight: 1.6, margin: 0 }}>{r.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* AUTOMATIONS TAB */}
        {activeTab === "automations" && (
          <div style={card}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <div style={sectionTitle}>Automation Log (FORGE)</div>
              <div style={{ display: "flex", gap: 16 }}>
                {[{ label: "Total Runs", val: "1,847", color: "#a78bfa" }, { label: "Success Rate", val: `${successRate}%`, color: "#4ade80" }, { label: "Failed", val: "1", color: "#f87171" }].map(s => (
                  <div key={s.label} style={summaryStat}>
                    <div style={{ fontSize: 20, fontWeight: 800, color: s.color }}>{s.val}</div>
                    <div style={{ fontSize: 9, color: T.textFaint, letterSpacing: 1 }}>{s.label.toUpperCase()}</div>
                  </div>
                ))}
              </div>
            </div>
            <div style={tableFrame}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={tableHead}>Workflow</th>
                  <th style={tableHead}>Trigger</th>
                  <th style={tableHead}>Status</th>
                  <th style={tableHead}>Duration</th>
                  <th style={tableHead}>Time</th>
                </tr>
              </thead>
              <tbody>
                {AUTOMATIONS.map(a => (
                  <tr key={a.id}
                    onMouseEnter={e => e.currentTarget.style.background = T.rowHover}
                    onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                    <td style={{ ...tableCell, color: T.titleColor, fontWeight: 600 }}>{a.name}</td>
                    <td style={{ ...tableCell, color: T.textMuted }}>{a.trigger}</td>
                    <td style={tableCell}>
                      <span style={{
                        padding: "3px 10px", borderRadius: 4, fontSize: 11, fontWeight: 600,
                        background: a.status === "success" ? "#064e3b" : a.status === "failed" ? "#450a0a" : "#422006",
                        color: a.status === "success" ? "#34d399" : a.status === "failed" ? "#f87171" : "#fbbf24",
                      }}>{a.status}</span>
                    </td>
                    <td style={{ ...tableCell, color: T.textMuted, fontFamily: "inherit" }}>{a.duration}</td>
                    <td style={{ ...tableCell, color: T.textFaint, fontSize: 11 }}>{a.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
          </div>
        )}

        {/* ALL LAYERS TAB */}
        {activeTab === "layers" && (
          <div style={card}>
            <div style={sectionTitle}>All 13 Layers</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 14 }}>
              {LAYERS.map(l => (
                <div key={l.id} style={{
                  padding: 18, borderRadius: 20,
                  background: l.status === "active" ? T.layerBgActive : T.layerBgInactive,
                  border: `1px solid ${l.status === "active" ? l.color + "30" : T.layerBorderInactive}`,
                  opacity: l.status === "active" ? 1 : 0.6,
                  borderTop: `3px solid ${l.status === "active" ? l.color : T.layerBorderTopInactive}`,
                  boxShadow: isLight ? '0 10px 28px rgba(15,23,42,0.04)' : '0 12px 28px rgba(2,6,23,0.14)',
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ fontSize: 18, color: l.color }}>{l.icon}</span>
                      <div>
                        <div style={{ fontSize: 12, fontWeight: 700, color: l.status === "active" ? T.titleColor : T.textMuted, letterSpacing: 1 }}>
                          <span style={{ fontSize: 10, color: T.textFaint, marginRight: 4 }}>L{l.id}</span>
                          {l.name}
                        </div>
                        <div style={{ fontSize: 10, color: T.textFaint }}>{l.type}</div>
                      </div>
                    </div>
                    <StatusDot status={l.status} />
                  </div>
                  <div style={{ fontSize: 11, color: T.textMuted, marginBottom: 6 }}>{l.desc}</div>
                  <div style={{ fontSize: 12, color: l.status === "active" ? l.color : T.inactiveNumColor, fontWeight: 600 }}>{l.metric}</div>
                  {l.status === "active" && (
                    <div style={{ marginTop: 8, height: 3, borderRadius: 2, background: T.progressBg }}>
                      <div style={{ height: "100%", borderRadius: 2, background: l.color, width: `${l.score}%` }} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* FOOTER */}
        <div style={{
          marginTop: 28, padding: "18px 20px",
          borderTop: T.footerBorder,
          display: "flex", justifyContent: "space-between", alignItems: "center",
          background: T.subCardBg,
          borderRadius: 20,
          border: T.tableBorder,
        }}>
          <span style={{ fontSize: 10, color: T.footerText, letterSpacing: 2 }}>NEXUS v1.0 · CATALYST AI · CONFIDENTIAL</span>
          <span style={{ fontSize: 10, color: T.footerText }}>Data refreshes every 60 seconds · Supabase Real-Time</span>
        </div>
        </main>
      </div>
    </div>
  );
}