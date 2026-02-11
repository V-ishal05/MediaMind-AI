import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "next-themes";
import { ArrowLeft, Sun, Moon } from "lucide-react";
import API from "../api/axios";

export default function Settings() {
  const navigate = useNavigate();
  const { theme, setTheme } = useTheme();

  const [mounted, setMounted] = useState(false);
  const [user, setUser] = useState(null);

  // Prevent hydration mismatch (important for next-themes)
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await API.get("/auth/me");
      setUser(res.data);
    } catch (error) {
      console.error("Profile error:", error);
    }
  };

  if (!mounted) return null;
  if (!user) return <div className="p-5">Loading...</div>;

  return (
    <div
      className="p-5"
      style={{
        minHeight: "100vh",
        background: "var(--settings-bg, transparent)",
      }}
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

        <h2 className="m-0">Account Settings</h2>
      </div>

      <div className="row">

        {/* ================= PROFILE CARD ================= */}
        <div className="col-md-6 mb-4">
          <div
            className="card p-4 shadow-sm border-0"
            style={{
              borderRadius: "20px",
              backdropFilter: "blur(20px)",
            }}
          >
            <h5 className="mb-4">Profile Information</h5>

            <div className="d-flex align-items-center">
              <img
                src={
                  user.profile_picture ||
                  `https://ui-avatars.com/api/?name=${user.name}`
                }
                alt="profile"
                width="90"
                height="90"
                style={{
                  borderRadius: "50%",
                  marginRight: "20px",
                  objectFit: "cover",
                }}
              />

              <div>
                <h6 className="mb-1">{user.name}</h6>
                <p className="text-muted mb-1">{user.email}</p>
                <small className="text-muted">
                  Member since: {new Date().getFullYear()}
                </small>
              </div>
            </div>
          </div>
        </div>

        {/* ================= APPEARANCE CARD ================= */}
        <div className="col-md-6 mb-4">
          <div
            className="card p-4 shadow-sm border-0"
            style={{
              borderRadius: "20px",
              backdropFilter: "blur(20px)",
            }}
          >
            <h5 className="mb-4">Appearance</h5>

            <div className="d-flex gap-3">

              {/* Light Mode */}
              <button
                className={`btn ${
                  theme === "light"
                    ? "btn-primary"
                    : "btn-outline-primary"
                }`}
                onClick={() => setTheme("light")}
              >
                <Sun size={16} className="me-2" />
                Light Mode
              </button>

              {/* Dark Mode */}
              <button
                className={`btn ${
                  theme === "dark"
                    ? "btn-dark"
                    : "btn-outline-dark"
                }`}
                onClick={() => setTheme("dark")}
              >
                <Moon size={16} className="me-2" />
                Dark Mode
              </button>

            </div>

            <p className="text-muted mt-3">
              Theme preference is saved automatically.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}
