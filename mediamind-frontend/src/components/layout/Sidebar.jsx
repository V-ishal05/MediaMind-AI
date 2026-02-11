import { useState } from "react";
import { Plus, Settings, LogOut, Pencil, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import API from "../../api/axios";

export default function Sidebar({
  sessions,
  activeChat,
  setActiveChat,
  setMessages,
  setPrompt,
  setSessions,
}) {
  const navigate = useNavigate();

  const [editingId, setEditingId] = useState(null);
  const [newTitle, setNewTitle] = useState("");

  // ================= RENAME =================
  const handleRename = async (sessionId) => {
    if (!newTitle.trim()) return;

    try {
      await API.put(`/chat/session/${sessionId}`, {
        title: newTitle,
      });

      setSessions((prev) =>
        prev.map((s) =>
          s._id === sessionId ? { ...s, title: newTitle } : s
        )
      );

      setEditingId(null);
      setNewTitle("");
    } catch (error) {
      console.error("Rename error:", error);
    }
  };

  // ================= DELETE =================
  const handleDelete = async (sessionId) => {
    try {
      await API.delete(`/chat/session/${sessionId}`);

      setSessions((prev) =>
        prev.filter((s) => s._id !== sessionId)
      );

      if (activeChat === sessionId) {
        setActiveChat(null);
        setMessages([]);
      }
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  // ================= LOGOUT =================
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="sidebar d-flex flex-column">

      {/* ================= TOP ================= */}
      <div className="p-4">
        <h5 className="fw-bold mb-3">MediaMind AI</h5>

        <button
          className="btn text-white w-100"
          style={{
            background: "linear-gradient(135deg,#5DA9FF,#7B61FF)",
            borderRadius: "12px",
          }}
          onClick={() => {
            setActiveChat(null);
            setMessages([]);
            setPrompt("");
          }}
        >
          <Plus size={16} /> New Chat
        </button>
      </div>

      {/* ================= SESSIONS ================= */}
      <div className="flex-grow-1 px-3 overflow-auto">
        <small className="text-muted">Recent Chats</small>

        {sessions.map((session) => (
          <div
            key={session._id}
            className={`session-item mt-2 ${
              activeChat === session._id ? "active-session" : ""
            }`}
          >
            {editingId === session._id ? (
              <>
                <input
                  className="form-control form-control-sm"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                />
                <button
                  className="btn btn-sm btn-primary mt-1"
                  onClick={() => handleRename(session._id)}
                >
                  Save
                </button>
              </>
            ) : (
              <div className="d-flex justify-content-between align-items-center">
                <span
  className="session-title"
  onClick={() => {
    setMessages([]);
    setActiveChat(session._id);
  }}
>
  {session.title}
</span>

                <div className="d-flex gap-2">
                  <Pencil
                    size={14}
                    className="icon-btn"
                    onClick={() => {
                      setEditingId(session._id);
                      setNewTitle(session.title);
                    }}
                  />
                  <Trash2
                    size={14}
                    className="icon-btn"
                    onClick={() => handleDelete(session._id)}
                  />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* ================= BOTTOM ================= */}
      <div className="p-4 border-top">
        <div
          className="sidebar-link mb-2"
          onClick={() => navigate("/settings")}
        >
          <Settings size={16} /> Settings
        </div>

        <div
          className="sidebar-link mb-2"
          onClick={() => {
            setActiveChat(null);
            setMessages([]);
            navigate("/analytics");
          }}
        >
          📊 Analytics
        </div>

        <div
          className="sidebar-link"
          onClick={handleLogout}
        >
          <LogOut size={16} /> Logout
        </div>
      </div>
    </div>
  );
}
