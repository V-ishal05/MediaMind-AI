import { useNavigate } from "react-router-dom";

export default function AboutPage() {
  const navigate = useNavigate();

  return (
    <div className="about-wrapper">

      <div className="container py-5">

        {/* Back Button */}
        <button
          className="btn back-btn mb-4"
          onClick={() => navigate("/settings")}
        >
          ← Back
        </button>

        <h2 className="main-title">About MediaMind</h2>

        <div className="card about-card shadow-lg p-5 rounded-4 mt-4">

          {/* What is MediaMind */}
          <h4 className="section-title mb-3">
            🚀 What is MediaMind?
          </h4>
          <p className="section-text">
            MediaMind is an AI-powered intelligent content and analytics platform
            designed to provide real-time media insights, AI-driven conversations,
            and personalized recommendations.
          </p>

          {/* How is MediaMind Different */}
          <h4 className="section-title mt-5 mb-3">
            💡 How is MediaMind Different?
          </h4>
          <ul className="custom-list">
            <li>AI-powered conversational interface</li>
            <li>Real-time analytics integration</li>
            <li>Personalized recommendation engine</li>
            <li>Modern dashboard UI</li>
            <li>Secure authentication with Google OAuth</li>
          </ul>

          {/* AI Model */}
          <h4 className="section-title mt-5 mb-3">
            🤖 AI Model Used
          </h4>
          <p className="section-text">
            MediaMind integrates advanced transformer-based LLM APIs
            for intelligent conversation and content generation.
          </p>

          {/* Technologies Used */}
          <h4 className="section-title mt-5 mb-3">
            🛠 Technologies Used
          </h4>
          <ul className="custom-list">
            <li><strong>Frontend:</strong> React + Bootstrap</li>
            <li><strong>Backend:</strong> FastAPI</li>
            <li><strong>Authentication:</strong> JWT + Google OAuth</li>
            <li><strong>Database:</strong> Pymongo/MongodbCompass</li>
            <li><strong>AI Integration:</strong> LLM API</li>
          </ul>

        </div>

      </div>
    </div>
  );
}
