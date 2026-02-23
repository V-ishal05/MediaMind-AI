import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import "bootstrap-icons/font/bootstrap-icons.css";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    profileName: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (formData.password !== formData.confirmPassword) {
      return setError("Passwords do not match");
    }

    if (formData.password.length < 6) {
      return setError("Password must be at least 6 characters");
    }

    try {
      setLoading(true);
      const response = await API.post("/auth/register", formData);

      if (response.data.message) {
        setSuccess("Registration successful! Redirecting...");
        setTimeout(() => navigate("/login"), 1500);
      }
    } catch (err) {
      setError(err.response?.data?.detail || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{
        backgroundImage: "url('/registration_bg.png')",
        backgroundSize: "110%", // 🔧 adjust zoom here
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
      }}
    >
      <div
        className="card p-5 text-center"
        style={{
          width: "100%",
          maxWidth: "450px",
          borderRadius: "20px",
          background: "rgba(255,255,255,0.88)",
          backdropFilter: "blur(15px)",
          boxShadow: "0 20px 40px rgba(0,0,0,0.2)"
        }}
      >
        {/* Back Button */}
<button
  type="button"
  onClick={() => navigate("/login")}
  style={{
    position: "absolute",
    top: "20px",
    left: "20px",
    border: "none",
    background: "transparent",
    fontSize: "18px",
    color: "#4e73df",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "6px"
  }}
>
  <i className="bi bi-arrow-left"></i>
  <span style={{ fontSize: "14px", fontWeight: "500" }}>
    Back
  </span>
</button>

        {/* Logo + Brand */}
        <div className="d-flex justify-content-center align-items-center mb-3">
          <img
            src="/mediamind-logo.png"
            alt="MediaMind Logo"
            style={{ height: "45px", marginRight: "10px" }}
          />
          <h4
            className="mb-0 fw-bold"
            style={{
              background: "linear-gradient(90deg, #4e73df, #224abe)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent"
            }}
          >
            MediaMind
          </h4>
        </div>

        <h3 className="fw-bold">Create Your Account</h3>
        <p className="text-muted mb-4">
          Join MediaMind and unleash your creativity!
        </p>

        {error && <div className="alert alert-danger">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleSubmit}>

          {/* Full Name */}
          <div className="position-relative mb-3">
            <i
              className="bi bi-person-fill"
              style={iconStyle}
            ></i>
            <input
              type="text"
              name="profileName"
              className="form-control custom-input ps-5"
              placeholder="Full Name"
              onChange={handleChange}
              required
            />
          </div>

          {/* Email */}
          <div className="position-relative mb-3">
            <i
              className="bi bi-envelope-fill"
              style={iconStyle}
            ></i>
            <input
              type="email"
              name="email"
              className="form-control custom-input ps-5"
              placeholder="Email Address"
              onChange={handleChange}
              required
            />
          </div>

          {/* Password */}
          <div className="position-relative mb-3">
            <i
              className="bi bi-lock-fill"
              style={iconStyle}
            ></i>

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              className="form-control custom-input ps-5 pe-5"
              placeholder="Password"
              onChange={handleChange}
              required
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              style={eyeButtonStyle}
            >
              <i
                className={showPassword ? "bi bi-eye-slash-fill" : "bi bi-eye-fill"}
                style={{ fontSize: "18px", color: "#4e73df" }}
              ></i>
            </button>
          </div>

          {/* Confirm Password */}
          <div className="position-relative mb-4">
            <i
              className="bi bi-shield-lock-fill"
              style={iconStyle}
            ></i>
            <input
              type="password"
              name="confirmPassword"
              className="form-control custom-input ps-5"
              placeholder="Confirm Password"
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="btn w-100 text-white fw-semibold"
            disabled={loading}
            style={{
              background: "linear-gradient(90deg, #4e73df, #224abe)",
              borderRadius: "12px",
              padding: "10px"
            }}
          >
            {loading ? "Signing Up..." : "Sign Up"}
          </button>

          <p className="mt-4">
            Already have an account?{" "}
            <span
              style={{ color: "#224abe", cursor: "pointer", fontWeight: "500" }}
              onClick={() => navigate("/login")}
            >
              Log In
            </span>
          </p>

        </form>
      </div>
    </div>
  );
};

/* 🔧 Reusable Styles */
const iconStyle = {
  position: "absolute",
  top: "50%",
  left: "15px",
  transform: "translateY(-50%)",
  color: "#4e73df",
  fontSize: "18px",
  zIndex: 2
};

const eyeButtonStyle = {
  position: "absolute",
  top: "50%",
  right: "15px",
  transform: "translateY(-50%)",
  border: "none",
  background: "transparent",
  cursor: "pointer",
  zIndex: 2
};

export default Register;
