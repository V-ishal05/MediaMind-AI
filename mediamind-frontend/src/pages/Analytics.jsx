import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  Cell,
} from "recharts";
import { ArrowLeft } from "lucide-react";

export default function Analytics() {
  const [data, setData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const res = await API.get("/chat/analytics");
      setData(res.data);
    } catch (error) {
      console.error("Analytics error:", error);
    }
  };

  if (!data) return <div className="p-5">Loading analytics...</div>;

  // ================= PREPARE DATA =================

  const messageTrend = Object.entries(data.daily_messages || {}).map(
    ([date, value]) => ({
      date,
      messages: value,
    })
  );

  const sessionTrend = Object.entries(data.daily_sessions || {}).map(
    ([date, value]) => ({
      date,
      sessions: value,
    })
  );

  const summaryChart = [
    { name: "Sessions", value: data.total_sessions },
    { name: "Total Msg", value: data.total_messages },
    { name: "User Msg", value: data.user_messages },
    { name: "AI Msg", value: data.assistant_messages },
  ];

  const colors = ["#5DA9FF", "#7B61FF", "#22C55E", "#F59E0B"];

  // ================= DARK MODE SUPPORT =================

  const isDark = document.documentElement.classList.contains("dark");

  const axisColor = isDark ? "#94A3B8" : "#475569";
  const gridColor = isDark ? "#334155" : "#E5E7EB";

  const tooltipStyle = {
    backgroundColor: isDark ? "#1e293b" : "#ffffff",
    border: "none",
    borderRadius: "8px",
    color: isDark ? "#f1f5f9" : "#111827",
  };

  return (
    <div className="analytics-page p-5">

      {/* ================= HEADER ================= */}
      <div className="d-flex align-items-center mb-4">
        <button
          className="btn btn-light me-3 shadow-sm"
          onClick={() => navigate("/Settings")}
        >
          <ArrowLeft size={16} className="me-2" />
          Back
        </button>
        <h2 className="m-0">Advanced Analytics</h2>
      </div>

      {/* ================= KPI CARDS ================= */}
      <div className="row mb-5">
        {summaryChart.map((item, index) => (
          <div className="col-md-3" key={index}>
            <div className="card p-4 shadow-sm border-0">
              <h6 className="muted-text">{item.name}</h6>
              <h3>{item.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* ================= MESSAGE TREND ================= */}
      <div className="card p-4 shadow-sm border-0 mb-4">
        <h5 className="mb-3">Messages (Last 7 Days)</h5>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={messageTrend}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
            <XAxis dataKey="date" stroke={axisColor} />
            <YAxis stroke={axisColor} />
            <Tooltip contentStyle={tooltipStyle} />
            <Line
              type="monotone"
              dataKey="messages"
              stroke="#7B61FF"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* ================= SESSION TREND ================= */}
      <div className="card p-4 shadow-sm border-0 mb-4">
        <h5 className="mb-3">Sessions Created (Last 7 Days)</h5>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={sessionTrend}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
            <XAxis dataKey="date" stroke={axisColor} />
            <YAxis stroke={axisColor} />
            <Tooltip contentStyle={tooltipStyle} />
            <Line
              type="monotone"
              dataKey="sessions"
              stroke="#22C55E"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* ================= SUMMARY BAR CHART ================= */}
      <div className="card p-4 shadow-sm border-0">
        <h5 className="mb-3">Overall Breakdown</h5>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={summaryChart}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
            <XAxis dataKey="name" stroke={axisColor} />
            <YAxis stroke={axisColor} />
            <Tooltip contentStyle={tooltipStyle} />
            <Bar dataKey="value" radius={[8, 8, 0, 0]}>
              {summaryChart.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={colors[index]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}
