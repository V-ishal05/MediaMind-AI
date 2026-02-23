import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/axios";
import "bootstrap/dist/css/bootstrap.min.css";
import { GoogleLogin } from "@react-oauth/google";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  /* ================= EMAIL LOGIN ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await API.post("/auth/login", formData);
      localStorage.setItem("token", response.data.access_token);
      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.detail || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  /* ================= GOOGLE LOGIN ================= */
  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      setGoogleLoading(true);

      const res = await API.post("/auth/google", {
        token_id: credentialResponse.credential,
      });

      localStorage.setItem("token", res.data.access_token);
      navigate("/dashboard");

    } catch (err) {
      alert("Google login failed");
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <div
      className="container-fluid vh-100 d-flex align-items-center auth-container"
      style={{
        backgroundImage: "url('/login_bg.png')", // 🔥 Put image in public folder
        backgroundSize: "cover",  // change to "110%" for slight zoom
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
      }}
    >
      <div
        className="row w-100 rounded-4 shadow-lg overflow-hidden"
        style={{
          maxWidth: "1200px",
          margin: "auto",
          backgroundColor: "white"
        }}
      >

        {/* ================= LEFT SIDE ================= */}
        <div className="col-md-6 d-flex flex-column justify-content-center p-5">

          {/* Logo */}
          <div className="mb-4 d-flex align-items-center gap-2">
            <img
              src="/mediamind-logo.png"
              alt="MediaMind Icon"
              style={{ height: "40px" }}
            />
            <h2 className="fw-bold m-0 gradient-text">
              MediaMind
            </h2>
          </div>

          {/* Heading */}
          <h4 className="fw-bold text-dark mb-4">
            Intelligent Media Insights, Instantly
          </h4>

          {/* Image */}
          <div className="position-relative mt-2" style={{ maxWidth: "450px" }}>
            <img
              src="/brain.png"
              alt="AI Brain"
              className="img-fluid rounded-4"
              style={{ opacity: 0.9 }}
            />

            <div
              className="position-absolute w-100 h-100 rounded-4"
              style={{
                top: 0,
                left: 0,
                background:
                  "linear-gradient(to top, rgba(255,255,255,0.95) 25%, rgba(255,255,255,0.2) 60%, rgba(255,255,255,0) 100%)"
              }}
            ></div>

            <div
              className="position-absolute"
              style={{
                bottom: "20px",
                left: "30px",
                right: "30px"
              }}
            >
              <p className="mb-1 fw-semibold small">🧠 AI-Powered Chat</p>
              <p className="text-muted small mb-2">
                Engage in intelligent conversations.
              </p>

              <p className="mb-1 fw-semibold small">📊 Real-Time Analytics</p>
              <p className="text-muted small mb-2">
                Make data-driven decisions.
              </p>

              <p className="mb-1 fw-semibold small">
                🎯 Personalized Recommendations
              </p>
              <p className="text-muted small">
                Get insights tailored for you.
              </p>
            </div>
          </div>
        </div>

        {/* ================= RIGHT SIDE ================= */}
        <div
          className="col-md-6 d-flex align-items-center justify-content-center position-relative p-5"
          style={{
            background: "linear-gradient(145deg, #f1f5f9, #ffffff)"
          }}
        >

          {/* Glow Background Effects */}
          <div
            style={{
              position: "absolute",
              width: "250px",
              height: "250px",
              background: "radial-gradient(circle, rgba(99,102,241,0.15), transparent 70%)",
              top: "10%",
              right: "15%",
              filter: "blur(20px)",
              zIndex: 0
            }}
          ></div>

          <div
            style={{
              position: "absolute",
              width: "200px",
              height: "200px",
              background: "radial-gradient(circle, rgba(59,130,246,0.12), transparent 70%)",
              bottom: "10%",
              left: "20%",
              filter: "blur(20px)",
              zIndex: 0
            }}
          ></div>

          {/* Login Card */}
          <div
            className="card border-0 shadow-lg p-4 rounded-4 auth-card"
            style={{
              width: "100%",
              maxWidth: "400px",
              backdropFilter: "blur(10px)",
              backgroundColor: "rgba(255,255,255,0.95)",
              boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
              zIndex: 1
            }}
          >
            <h2 className="fw-bold text-center mb-2">Sign In</h2>
            <p className="text-muted text-center mb-4 small">
    Welcome back to <span className="fw-semibold text-primary">MediaMind AI</span>
  </p>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label small">Email</label>
                <input
                  type="email"
                  name="email"
                  className="form-control rounded-3"
                  placeholder="Enter your email"
                  onChange={handleChange}
                  required
                  style={{
          border: "1px solid #e2e8f0",
          transition: "all 0.3s ease"
        }}
                />
              </div>

              <div className="mb-3">
                <label className="form-label small fw-semibold">Password</label>
                <input
                  type="password"
                  name="password"
                  className="form-control rounded-3"
                  placeholder="Enter your password"
                  onChange={handleChange}
                  required
                  style={{
          border: "1px solid #e2e8f0",
          transition: "all 0.3s ease"
        }}
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary w-100 rounded-3 mb-3"
                disabled={loading}
                style={{
        background: "linear-gradient(90deg, #4f46e5, #3b82f6)",
        color: "white",
        padding: "10px",
        transition: "all 0.3s ease"
      }}
              >
                {loading ? (
                  <div className="d-flex justify-content-center align-items-center gap-2">
                    <div className="spinner"></div>
                    Signing In...
                  </div>
                ) : (
                  "Sign In"
                )}
              </button>
            </form>

            <div className="text-center mb-3">
              <span className="text-muted small">OR</span>
            </div>

            {googleLoading ? (
              <div className="d-flex justify-content-center align-items-center gap-2 mb-3">
                <div className="spinner"></div>
                Connecting to Google...
              </div>
            ) : (
              <div className="mb-3 d-flex justify-content-center">
                  <div style={{
          padding: "8px 16px",
          borderRadius: "10px",
          background: "#f8fafc",
          border: "1px solid #e2e8f0"
        }}>
                <GoogleLogin
                  onSuccess={handleGoogleSuccess}
                  onError={() => alert("Google Login Failed")}
                />
              </div>
              </div>
            )}

            <p className="text-center small mb-2 text-muted">
    🔒 Secure login powered by <span className="fw-semibold">MediaMind AI</span>
  </p>

            <p className="text-center mb-0 small">
              Don't have an account?{" "}
              <Link to="/register" className="fw-semibold text-primary">
                Sign Up
              </Link>
            </p>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
