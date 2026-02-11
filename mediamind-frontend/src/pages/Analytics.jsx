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

  return (
    <div
      className="p-5"
      style={{ background: "#F4F6FA", minHeight: "100vh" }}
    >
      {/* ================= HEADER ================= */}
      <div className="d-flex align-items-center mb-4">
        <button
          className="btn btn-light me-3 shadow-sm"
          onClick={() => navigate("/dashboard")}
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
              <h6 className="text-muted">{item.name}</h6>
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
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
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
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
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
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" radius={[8, 8, 0, 0]}>
              {summaryChart.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={colors[index]}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
