import React, { useState, useRef, useMemo, useEffect } from "react";
import * as XLSX from "xlsx";
import {
  getDashboardSummary,
  getSurveyQuestions,
  getFlaggedConcerns,
  getLatestReport,
  CONFIDENCE_THRESHOLD,
} from "./mockData";
import nitorLogo from "./assets/nitor-logo.png";

const COLORS = {
  bg: "#f3efe8",
  dark: "#161311",
  darkCard: "#2a2422",
  accent: "#c0392b",
  accentLight: "#4caf6b",
  accentBg: "#fbe9e7",
  accentText: "#a8281b",
  textMuted: "#6b5957",
  textFaint: "#9c8482",
  border: "#ecdedc",
  sidebarW: 56,
  danger: "#c0392b",
  dangerBg: "#fbe9e7",
  dangerText: "#a8281b",
  happy: "#4caf6b",
  happyBg: "#e8f3e6",
  iconBg: "#f6f1ec",
  track: "#f1e7e4",
};

function Icon(props) {
  var name = props.name;
  var size = props.size || 20;
  var color = props.color || "currentColor";

  var icons = {
    dashboard: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
    list: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <line x1="8" y1="6" x2="21" y2="6" />
        <line x1="8" y1="12" x2="21" y2="12" />
        <line x1="8" y1="18" x2="21" y2="18" />
        <circle cx="3" cy="6" r="1" fill={color} />
        <circle cx="3" cy="12" r="1" fill={color} />
        <circle cx="3" cy="18" r="1" fill={color} />
      </svg>
    ),
    upload: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
        <polyline points="17 8 12 3 7 8" />
        <line x1="12" y1="3" x2="12" y2="15" />
      </svg>
    ),
    logout: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
        <polyline points="16 17 21 12 16 7" />
        <line x1="21" y1="12" x2="9" y2="12" />
      </svg>
    ),
    alert: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    ),
    download: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" y1="15" x2="12" y2="3" />
      </svg>
    ),
    search: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    ),
    report: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
    people: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87" />
        <path d="M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
    message: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" />
      </svg>
    ),
  };

  return icons[name] || null;
}

function Donut(props) {
  var happyPct = props.happyPct;
  var unhappyPct = props.unhappyPct;
  var size = props.size || 150;

  var r = 58;
  var stroke = 20;
  var circumference = 2 * Math.PI * r;
  var happyLen = (happyPct / 100) * circumference;
  var unhappyLen = (unhappyPct / 100) * circumference;
  var center = size / 2;

  return (
    <svg width={size} height={size} viewBox={"0 0 " + size + " " + size}>
      <circle cx={center} cy={center} r={r} fill="none" stroke={COLORS.darkCard} strokeWidth={stroke} />
      <circle
        cx={center}
        cy={center}
        r={r}
        fill="none"
        stroke={COLORS.happy}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={happyLen + " " + circumference}
        transform={"rotate(-90 " + center + " " + center + ")"}
      />
      <circle
        cx={center}
        cy={center}
        r={r}
        fill="none"
        stroke={COLORS.danger}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={unhappyLen + " " + circumference}
        strokeDashoffset={-happyLen}
        transform={"rotate(-90 " + center + " " + center + ")"}
      />
      <text x={center} y={center - 3} textAnchor="middle" fontSize="22" fontWeight="600" fill="#fff">
        {happyPct}%
      </text>
      <text x={center} y={center + 16} textAnchor="middle" fontSize="10" letterSpacing="1" fill={COLORS.textFaint}>
        HAPPY
      </text>
    </svg>
  );
}

function MetricCard(props) {
  var label = props.label;
  var value = props.value;
  var icon = props.icon;
  var iconColor = props.iconColor || COLORS.accent;
  var iconBg = props.iconBg || COLORS.accentBg;

  return (
    <div style={{ flex: 1, background: "#fff", borderRadius: 14, padding: "18px 20px", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
      <div>
        <p style={{ fontSize: 11, fontWeight: 600, color: COLORS.textMuted, margin: "0 0 10px", textTransform: "uppercase", letterSpacing: 0.5 }}>{label}</p>
        <p style={{ fontSize: 26, fontWeight: 600, margin: 0, color: COLORS.dark }}>
          {typeof value === "number" ? value.toLocaleString() : value}
        </p>
      </div>
      <div style={{ width: 38, height: 38, borderRadius: "50%", background: iconBg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <Icon name={icon} size={17} color={iconColor} />
      </div>
    </div>
  );
}

function ProgressBar(props) {
  var pct = props.pct;
  var color = props.color;
  return (
    <div style={{ width: "100%", height: 6, borderRadius: 6, background: COLORS.track, overflow: "hidden" }}>
      <div style={{ width: pct + "%", height: "100%", background: color, borderRadius: 6 }} />
    </div>
  );
}

export default function NpulseDashboard() {
  var navState = useState("dashboard");
  var activeNav = navState[0];
  var setActiveNav = navState[1];

  var summaryState = useState(getDashboardSummary());
  var summary = summaryState[0];

  var questionsState = useState(getSurveyQuestions());
  var questions = questionsState[0];
  var setQuestions = questionsState[1];

  var concernsState = useState(getFlaggedConcerns());
  var concerns = concernsState[0];

  var reportState = useState(getLatestReport());
  var report = reportState[0];

  var uploadStatusState = useState(null);
  var uploadStatus = uploadStatusState[0];
  var setUploadStatus = uploadStatusState[1];

  var selectedConcernState = useState(null);
  var selectedConcern = selectedConcernState[0];
  var setSelectedConcern = selectedConcernState[1];

  var searchTextState = useState("");
  var searchText = searchTextState[0];
  var setSearchText = searchTextState[1];

  var concernQueryState = useState("");
  var concernQuery = concernQueryState[0];
  var setConcernQuery = concernQueryState[1];

  var activeTabState = useState("all");
  var activeTab = activeTabState[0];
  var setActiveTab = activeTabState[1];

  var resolvedIdsState = useState([]);
  var resolvedIds = resolvedIdsState[0];
  var setResolvedIds = resolvedIdsState[1];

  var fileInputRef = useRef(null);

  useEffect(function () {
    var prevBodyMargin = document.body.style.margin;
    var prevBodyBg = document.body.style.background;
    var prevHtmlBg = document.documentElement.style.background;
    var prevColorScheme = document.documentElement.style.colorScheme;

    document.body.style.margin = "0";
    document.body.style.background = COLORS.bg;
    document.documentElement.style.background = COLORS.bg;
    document.documentElement.style.colorScheme = "light";

    return function () {
      document.body.style.margin = prevBodyMargin;
      document.body.style.background = prevBodyBg;
      document.documentElement.style.background = prevHtmlBg;
      document.documentElement.style.colorScheme = prevColorScheme;
    };
  }, []);

  function handleFileChange(e) {
    var file = e.target.files && e.target.files[0];
    if (!file) return;

    var reader = new FileReader();
    reader.onload = function (evt) {
      try {
        var data = new Uint8Array(evt.target.result);
        var workbook = XLSX.read(data, { type: "array" });
        var sheet = workbook.Sheets[workbook.SheetNames[0]];
        var rows = XLSX.utils.sheet_to_json(sheet, { header: 1 });

        var newQuestions = rows
          .map(function (row) {
            return row && row[0] ? String(row[0]).trim() : "";
          })
          .filter(function (text) {
            return text.length > 0;
          })
          .map(function (text, idx) {
            return { id: "uploaded-" + idx, text: text };
          });

        if (newQuestions.length === 0) {
          setUploadStatus({ type: "error", message: "No questions found in the first column." });
          return;
        }

        setQuestions(newQuestions);
        setUploadStatus({
          type: "success",
          message: "Loaded " + newQuestions.length + " questions from " + file.name + ".",
        });
      } catch (err) {
        setUploadStatus({ type: "error", message: "Couldn't read that file. Use .xlsx or .xls format." });
      }
    };
    reader.readAsArrayBuffer(file);
    e.target.value = "";
  }

  function handleDownloadReport() {
    alert(
      "Report: " + report.month +
      "\nHappy " + report.happyPct + "% / Unhappy " + report.unhappyPct + "%" +
      "\nFlagged " + report.flagged + ", resolved " + report.resolved
    );
  }

  function handleMarkResolved(id) {
    setResolvedIds(function (prev) {
      if (prev.indexOf(id) !== -1) return prev;
      return prev.concat([id]);
    });
    setSelectedConcern(null);
  }

  var filteredQuestions = questions.filter(function (q) {
    return q.text.toLowerCase().indexOf(searchText.toLowerCase()) !== -1;
  });

  var concernsWithState = useMemo(function () {
    return concerns.map(function (c) {
      return Object.assign({}, c, { resolved: resolvedIds.indexOf(c.id) !== -1 });
    });
  }, [concerns, resolvedIds]);

  var activeCount = concernsWithState.filter(function (c) { return !c.resolved; }).length;
  var resolvedCount = concernsWithState.filter(function (c) { return c.resolved; }).length;

  var filteredConcerns = useMemo(function () {
    return concernsWithState.filter(function (c) {
      var q = concernQuery.toLowerCase();
      var matchesQuery = c.employeeRef.toLowerCase().indexOf(q) !== -1 || c.question.toLowerCase().indexOf(q) !== -1;
      var matchesTab = activeTab === "all" || (activeTab === "active" && !c.resolved) || (activeTab === "resolved" && c.resolved);
      return matchesQuery && matchesTab;
    });
  }, [concernsWithState, concernQuery, activeTab]);

  var navItems = [
    { id: "dashboard", icon: "dashboard" },
    { id: "questions", icon: "list" },
    { id: "reports", icon: "report" },
    { id: "logout", icon: "logout" },
  ];

  var tabs = [
    { id: "all", label: "All", count: concernsWithState.length },
    { id: "active", label: "Active", count: activeCount },
    { id: "resolved", label: "Resolved", count: resolvedCount },
  ];

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", background: COLORS.bg, minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <style>{`
        html, body { background: ${COLORS.bg}; margin: 0; }
        .np-scroll { scrollbar-color: ${COLORS.border} transparent; scrollbar-width: thin; }
        .np-scroll::-webkit-scrollbar { width: 8px; height: 8px; }
        .np-scroll::-webkit-scrollbar-track { background: transparent; }
        .np-scroll::-webkit-scrollbar-thumb { background-color: ${COLORS.border}; border-radius: 8px; }
        .np-scroll::-webkit-scrollbar-thumb:hover { background-color: ${COLORS.textFaint}; }
      `}</style>
      <div style={{ background: COLORS.dark, padding: "16px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ background: "#fff", borderRadius: 8, padding: "4px 8px", display: "flex", alignItems: "center", height: 28 }}>
            <img src={nitorLogo} alt="Nitor Infotech" style={{ height: 18, display: "block" }} />
          </div>
          <span style={{ color: "#fff", fontSize: 17, letterSpacing: 0.5, fontWeight: 500, fontVariant: "small-caps" }}>
            Npulse portal
          </span>
        </div>
        <span style={{ background: COLORS.darkCard, color: "#fff", fontSize: 13, padding: "6px 16px", borderRadius: 20 }}>
          HR admin
        </span>
      </div>

      <div style={{ display: "flex", flex: 1 }}>
        <div style={{ width: COLORS.sidebarW, background: "#fff", display: "flex", flexDirection: "column", alignItems: "center", padding: "20px 0", gap: 20, borderRight: "0.5px solid " + COLORS.border, flexShrink: 0 }}>
          {navItems.map(function (item) {
            var isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                onClick={function () { setActiveNav(item.id); }}
                title={item.id}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 8,
                  border: "none",
                  cursor: "pointer",
                  background: isActive ? COLORS.accentBg : "transparent",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: isActive ? COLORS.accent : "#9aa3b2",
                  transition: "background 0.15s",
                }}
              >
                <Icon name={item.icon} size={19} color={isActive ? COLORS.accent : "#9aa3b2"} />
              </button>
            );
          })}
        </div>

        <div className="np-scroll" style={{ flex: 1, padding: "28px 32px", display: "flex", flexDirection: "column", gap: 20, overflowY: "auto" }}>

          <div style={{ background: "#fff", borderRadius: 14, padding: "20px 24px" }}>
            <span style={{ fontSize: 22, fontWeight: 700, color: COLORS.dark, display: "block", marginBottom: 4 }}>
              Employee Feedback Analytics
            </span>
            <span style={{ fontSize: 13, color: COLORS.textMuted }}>
              Monitor workspace sentiment, review flagged employee concerns, and upload questionnaires.
            </span>
          </div>

          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <MetricCard label="Total employees" value={summary.totalEmployees} icon="people" iconColor={COLORS.accent} iconBg={COLORS.accentBg} />
            <MetricCard label="Monthly responses" value={summary.responsesThisMonth} icon="message" iconColor={COLORS.happy} iconBg={COLORS.happyBg} />
            <MetricCard label="Active flagged concerns" value={activeCount} icon="alert" iconColor={COLORS.accent} iconBg={COLORS.accentBg} />
          </div>

          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <div style={{ flex: 1.3, minWidth: 300, background: COLORS.dark, borderRadius: 14, padding: "24px 28px", display: "flex", gap: 24, alignItems: "center", flexWrap: "wrap" }}>
              <div style={{ flex: 1, minWidth: 170 }}>
                <p style={{ fontSize: 11, fontWeight: 600, color: COLORS.textFaint, margin: "0 0 8px", textTransform: "uppercase", letterSpacing: 0.6 }}>
                  Current sentiment summary
                </p>
                <p style={{ fontSize: 19, fontWeight: 600, color: "#fff", margin: "0 0 4px" }}>{summary.month} Pulse Check</p>
                <p style={{ fontSize: 12, color: COLORS.textFaint, margin: "0 0 18px" }}>Sentiment distributions across active team units.</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: 14 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ width: 10, height: 10, borderRadius: "50%", background: COLORS.happy, display: "inline-block" }} />
                    <span style={{ color: "#fff" }}>Happy</span>
                    <span style={{ color: COLORS.textFaint, fontSize: 12 }}>{summary.happyPct}% of workforce</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ width: 10, height: 10, borderRadius: "50%", background: COLORS.danger, display: "inline-block" }} />
                    <span style={{ color: "#fff" }}>Unhappy</span>
                    <span style={{ color: COLORS.textFaint, fontSize: 12 }}>{summary.unhappyPct}% of workforce</span>
                  </div>
                </div>
              </div>
              <Donut happyPct={summary.happyPct} unhappyPct={summary.unhappyPct} />
            </div>

            <div style={{ flex: 1, minWidth: 260, background: "#fff", borderRadius: 14, padding: "20px 24px", display: "flex", flexDirection: "column", gap: 14 }}>
              <p style={{ fontSize: 11, fontWeight: 600, color: COLORS.textMuted, margin: 0, textTransform: "uppercase", letterSpacing: 0.6 }}>
                Trend alerts
              </p>
              <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                <div style={{ width: 34, height: 34, borderRadius: "50%", background: COLORS.accentBg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon name="alert" size={16} color={COLORS.accent} />
                </div>
                <div>
                  <p style={{ fontSize: 14, fontWeight: 600, color: COLORS.dark, margin: "0 0 2px" }}>
                    Unhappy Index +{summary.unhappyTrendPts} Points
                  </p>
                  <p style={{ fontSize: 12, color: COLORS.textMuted, margin: 0 }}>Monthly uptick detected.</p>
                </div>
              </div>
              <div style={{ background: COLORS.dangerBg, borderRadius: 10, padding: "12px 14px" }}>
                <span style={{ fontSize: 13, color: COLORS.dangerText }}>
                  Attention: {activeCount} active flagged employee responses need HR verification and support.
                </span>
              </div>
            </div>
          </div>

          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>

            <div style={{ flex: 1.3, minWidth: 300, background: "#fff", borderRadius: 14, height: 480, display: "flex", flexDirection: "column", overflow: "hidden" }}>
              <div style={{ padding: "20px 22px 14px", flexShrink: 0 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, flexWrap: "wrap", marginBottom: 14 }}>
                  <div>
                    <span style={{ fontSize: 15, fontWeight: 600, color: COLORS.dark, display: "block", marginBottom: 2 }}>Flagged Employee Concerns</span>
                    <span style={{ fontSize: 12, color: COLORS.textMuted }}>Verify automated sentiment tags and log resolutions.</span>
                  </div>
                  <div style={{ display: "flex", background: COLORS.iconBg, borderRadius: 20, padding: 3, gap: 2 }}>
                    {tabs.map(function (t) {
                      var isActive = activeTab === t.id;
                      return (
                        <button
                          key={t.id}
                          onClick={function () { setActiveTab(t.id); }}
                          style={{
                            fontSize: 12,
                            fontWeight: 600,
                            padding: "6px 12px",
                            borderRadius: 16,
                            border: "none",
                            cursor: "pointer",
                            background: isActive ? COLORS.dark : "transparent",
                            color: isActive ? "#fff" : COLORS.textMuted,
                            whiteSpace: "nowrap",
                          }}
                        >
                          {t.label}{t.id !== "all" ? " (" + t.count + ")" : ""}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div style={{ position: "relative" }}>
                  <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: COLORS.textMuted }}>
                    <Icon name="search" size={15} color={COLORS.textMuted} />
                  </span>
                  <input
                    value={concernQuery}
                    onChange={function (e) { setConcernQuery(e.target.value); }}
                    placeholder="Search by employee ID or concern area"
                    style={{ width: "100%", paddingLeft: 36, boxSizing: "border-box", fontSize: 13, borderRadius: 10, border: "0.5px solid " + COLORS.border, padding: "10px 12px 10px 36px", outline: "none", color: COLORS.dark, background: COLORS.bg }}
                  />
                </div>
              </div>

              <div className="np-scroll" style={{ flex: 1, overflowY: "auto", padding: "0 22px 18px" }}>
                {filteredConcerns.length === 0 ? (
                  <p style={{ fontSize: 13, color: COLORS.textMuted, textAlign: "center", padding: "24px 0" }}>No matching concerns.</p>
                ) : (
                  filteredConcerns.map(function (c) {
                    var lowConf = c.confidence < CONFIDENCE_THRESHOLD;
                    var pct = Math.round(c.confidence * 100);
                    return (
                      <div key={c.id} style={{ borderTop: "0.5px solid " + COLORS.border, padding: "14px 0", textAlign: "left" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6, gap: 8 }}>
                          <div>
                            <span style={{ fontSize: 13, fontWeight: 600, color: COLORS.dark }}>{c.employeeRef}</span>
                            <span style={{ fontSize: 12, color: COLORS.textFaint }}> &nbsp;&#8226;&nbsp; {c.submittedAgo}</span>
                            {c.resolved && (
                              <span style={{ marginLeft: 8, fontSize: 11, background: COLORS.happyBg, color: "#2f6b2a", padding: "2px 8px", borderRadius: 10 }}>Resolved</span>
                            )}
                          </div>
                        </div>
                        <p style={{ fontSize: 13, color: "#1a1f29", margin: "0 0 10px", textAlign: "left" }}>{c.question}</p>
                        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                          <span
                            style={{
                              background: lowConf ? "#f1f1f1" : COLORS.dangerBg,
                              color: lowConf ? COLORS.textMuted : COLORS.dangerText,
                              fontSize: 12,
                              padding: "3px 10px",
                              borderRadius: 12,
                              flexShrink: 0,
                            }}
                          >
                            {lowConf ? "Needs review" : "Unhappy"}
                          </span>
                          <button
                            onClick={function () { setSelectedConcern(c); }}
                            style={{ fontSize: 12, padding: "5px 14px", borderRadius: 8, border: "0.5px solid " + COLORS.border, background: "#fff", cursor: "pointer", color: COLORS.dark }}
                          >
                            Review
                          </button>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <span style={{ fontSize: 11, color: COLORS.textMuted, whiteSpace: "nowrap" }}>Confidence Score:</span>
                          <ProgressBar pct={pct} color={lowConf ? COLORS.textFaint : COLORS.danger} />
                          <span style={{ fontSize: 11, color: COLORS.textMuted, whiteSpace: "nowrap" }}>{pct}%</span>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            <div style={{ flex: 1, minWidth: 260, background: "#fff", borderRadius: 14, height: 480, display: "flex", flexDirection: "column", overflow: "hidden" }}>
              <div style={{ padding: "20px 22px 0", flexShrink: 0 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14, gap: 8 }}>
                  <div>
                    <span style={{ fontSize: 15, fontWeight: 600, color: COLORS.dark, display: "block", marginBottom: 2 }}>Survey Questions</span>
                    <span style={{ fontSize: 12, color: COLORS.textMuted }}>{questions.length} active questions in current questionnaire.</span>
                  </div>
                  <button
                    onClick={function () { fileInputRef.current && fileInputRef.current.click(); }}
                    style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, background: COLORS.accent, color: "#fff", border: "none", padding: "8px 16px", borderRadius: 8, cursor: "pointer", flexShrink: 0 }}
                  >
                    <Icon name="upload" size={15} color="#fff" />
                    Upload Excel
                  </button>
                  <input ref={fileInputRef} type="file" accept=".xlsx,.xls" onChange={handleFileChange} style={{ display: "none" }} />
                </div>

                <div style={{ position: "relative", marginBottom: 10 }}>
                  <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: COLORS.textMuted }}>
                    <Icon name="search" size={15} color={COLORS.textMuted} />
                  </span>
                  <input
                    value={searchText}
                    onChange={function (e) { setSearchText(e.target.value); }}
                    placeholder="Search by question text"
                    style={{ width: "100%", paddingLeft: 36, boxSizing: "border-box", fontSize: 13, borderRadius: 10, border: "0.5px solid " + COLORS.border, padding: "10px 12px 10px 36px", outline: "none", color: COLORS.dark, background: COLORS.bg }}
                  />
                </div>

                {uploadStatus && (
                  <div
                    style={{
                      fontSize: 13,
                      padding: "8px 12px",
                      borderRadius: 8,
                      marginBottom: 12,
                      background: uploadStatus.type === "success" ? "#e8f3e6" : "#fbe9e7",
                      color: uploadStatus.type === "success" ? "#2f6b2a" : "#c0392b",
                    }}
                  >
                    {uploadStatus.message}
                  </div>
                )}
              </div>

              <div className="np-scroll" style={{ flex: 1, overflowY: "auto", padding: "0 22px 18px" }}>
                {filteredQuestions.map(function (q, i) {
                  return (
                    <div
                      key={q.id}
                      style={{ padding: "10px 0", borderTop: i === 0 ? "none" : "0.5px solid " + COLORS.border, fontSize: 13, color: "#1a1f29", display: "flex", gap: 8 }}
                    >
                      <span style={{ color: COLORS.textFaint, flexShrink: 0 }}>{i + 1}.</span>
                      <span>{q.text}</span>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          <div style={{ background: "#fff", borderRadius: 14, padding: "18px 22px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
              <span style={{ fontSize: 15, fontWeight: 600, color: COLORS.dark }}>Monthly report</span>
              <button
                onClick={handleDownloadReport}
                style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, background: COLORS.accent, color: "#fff", border: "none", padding: "8px 16px", borderRadius: 8, cursor: "pointer" }}
              >
                <Icon name="download" size={15} color="#fff" />
                Download
              </button>
            </div>
            <p style={{ fontSize: 12, color: COLORS.textMuted, margin: 0 }}>
              {report.month} - {report.happyPct}% happy, {report.unhappyPct}% unhappy - {report.flagged} flagged, {report.resolved} resolved
            </p>
          </div>
        </div>
      </div>

      {selectedConcern && (
        <div
          style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 50 }}
          onClick={function () { setSelectedConcern(null); }}
        >
          <div
            style={{ background: "#fff", borderRadius: 14, padding: 28, width: 380, boxShadow: "0 8px 32px rgba(0,0,0,0.18)" }}
            onClick={function (e) { e.stopPropagation(); }}
          >
            <p style={{ fontSize: 16, fontWeight: 600, margin: "0 0 16px", color: COLORS.dark }}>Concern detail</p>
            <p style={{ fontSize: 13, color: COLORS.textMuted, margin: "0 0 6px" }}>
              Employee: <span style={{ color: COLORS.dark }}>{selectedConcern.employeeRef}</span>
            </p>
            <p style={{ fontSize: 13, color: COLORS.textMuted, margin: "0 0 6px" }}>
              Question: <span style={{ color: COLORS.dark }}>{selectedConcern.question}</span>
            </p>
            <p style={{ fontSize: 13, color: COLORS.textMuted, margin: "0 0 6px" }}>
              Sentiment: <span style={{ color: COLORS.dark }}>Unhappy ({Math.round(selectedConcern.confidence * 100)}% confidence)</span>
            </p>
            <p style={{ fontSize: 13, color: COLORS.textMuted, margin: "0 0 20px" }}>
              Submitted: <span style={{ color: COLORS.dark }}>{selectedConcern.submittedAgo}</span>
            </p>
            <div style={{ display: "flex", gap: 10 }}>
              <button
                onClick={function () { setSelectedConcern(null); }}
                style={{ flex: 1, fontSize: 13, padding: "9px 0", borderRadius: 8, border: "0.5px solid " + COLORS.border, background: "#fff", cursor: "pointer", color: COLORS.dark }}
              >
                Close
              </button>
              <button
                onClick={function () { handleMarkResolved(selectedConcern.id); }}
                style={{ flex: 1, fontSize: 13, padding: "9px 0", borderRadius: 8, border: "none", background: COLORS.accent, color: "#fff", cursor: "pointer" }}
              >
                Mark resolved
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
