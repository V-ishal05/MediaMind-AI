import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Sun, Moon } from "lucide-react";
import API from "../api/axios";

export default function Settings() {
  const navigate = useNavigate();

  const [mounted, setMounted] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const [theme, setTheme] = useState("light");

  // 🔥 MANUAL THEME STATE
  // const [theme, setTheme] = useState(
  //   localStorage.getItem("theme") || "light"
  // );

  // // Apply theme to <html>
  // useEffect(() => {
  //   document.documentElement.classList.remove("light", "dark");
  //   document.documentElement.classList.add(theme);
  //   localStorage.setItem("theme", theme);
  // }, [theme]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
      return;
    }
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await API.get("/auth/me");
      setUser(res.data);

      // 🔥 Load theme from backend
      const userTheme = res.data.theme || "light";
      setTheme(userTheme);

      document.documentElement.classList.remove("light", "dark");
      document.documentElement.classList.add(userTheme);

    } catch (error) {

      if (error.response?.status === 401) {
        localStorage.removeItem("token");
        navigate("/");
      }
    } finally {
      setLoading(false);
    }
  };

  if (!mounted) return null;
  if (loading) return <div className="p-5">Loading...</div>;
  if (!user) return null;

  return (
    <div className="settings-page">

      {/* HEADER */}
      <div className="settings-header">
        <button
          className="back-btn-modern"
          onClick={() => navigate("/Dashboard")}
        >
          <ArrowLeft size={16} />
          Back
        </button>

        <h2 className="settings-title">Account Settings</h2>
      </div>

      <div className="row">

        {/* PROFILE CARD */}
        <div className="col-md-6 mb-4">
          <div className="settings-card p-4 h-100">
            <h5 className="section-heading">Profile Information</h5>

            <div className="profile-box">
              <div className="profile-avatar">
                <img
                  src={
                    user.profile_picture ||
                    `https://ui-avatars.com/api/?name=${user.name}`
                  }
                  alt="profile"
                />
              </div>

              <div>
                <h5 className="mb-1">{user.name}</h5>
                <p className="muted-text">{user.email}</p>
              </div>
            </div>
          </div>
        </div>

        {/* APPEARANCE CARD */}
        <div className="col-md-6 mb-4">
          <div className="settings-card p-4 h-100">
            <h5 className="section-heading">Appearance</h5>

            <div className="theme-toggle">
              <button
                className={`theme-btn ${theme === "light" ? "active-theme" : ""
                  }`}
                onClick={async () => {
                  setTheme("light");

                  document.documentElement.classList.remove("light", "dark");
                  document.documentElement.classList.add("light");

                  await API.put("/auth/theme", { theme: "light" });
                }}
              >
                <Sun size={16} />
                Light
              </button>

              <button
                className={`theme-btn ${theme === "dark" ? "active-theme" : ""
                  }`}
                onClick={async () => {
                  setTheme("dark");

                  document.documentElement.classList.remove("light", "dark");
                  document.documentElement.classList.add("dark");

                  await API.put("/auth/theme", { theme: "dark" });
                }}
              >
                <Moon size={16} />
                Dark
              </button>
            </div>
          </div>
        </div>

        {/* ANALYTICS CARD */}
        <div className="col-md-6 mb-4">
          <div
            className="settings-card p-4 h-100 clickable-card"
            onClick={() => navigate("/settings/analytics")}
          >
            <div className="card-flex">
              <div>
                <h5>Analytics</h5>
                <p className="muted-text">View chat statistics</p>
              </div>
              <span className="arrow">→</span>
            </div>
          </div>
        </div>

        {/* ABOUT CARD */}
        <div className="col-md-6 mb-4">
          <div
            className="settings-card p-4 h-100 clickable-card"
            onClick={() => navigate("/settings/about")}
          >
            <div className="card-flex">
              <div>
                <h5>About MediaMind</h5>
                <p className="muted-text">
                  Learn about this project
                </p>
              </div>
              <span className="arrow">→</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
