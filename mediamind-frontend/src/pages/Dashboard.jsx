import { useState, useEffect } from "react";
import { useTheme } from "next-themes";

import API from "../api/axios";
import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";
import ChatWindow from "../components/chat/ChatWindow";
import ChatInput from "../components/chat/ChatInput";

export default function Dashboard() {
  const { setTheme } = useTheme();
  const [activeChat, setActiveChat] = useState(null);
  const [sessions, setSessions] = useState([]);
  const [user, setUser] = useState(null);

  const [prompt, setPrompt] = useState("");
  const [messages, setMessages] = useState([]);
  const [useCase, setUseCase] = useState("general");
  const [tone, setTone] = useState("Professional");
  const [loading, setLoading] = useState(false);

  // ================= INITIAL LOAD =================
  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    try {
      const profileRes = await API.get("/auth/me");
      setUser(profileRes.data);

      // ✅ Apply saved theme
      const savedTheme = profileRes.data.theme || "light";
      setTheme(savedTheme);

      const sessionsRes = await API.get("/chat/sessions");
      setSessions(sessionsRes.data);
    } catch (error) {
      if (error.response?.status === 401) {
        localStorage.removeItem("token");
        window.location.href = "/";
      } else {
        console.error("Initial fetch error:", error);
      }
    }
  };

  // ================= LOAD SESSION MESSAGES =================
  useEffect(() => {
    if (!activeChat) return;

    const fetchMessages = async () => {
      try {
        const res = await API.get(`/chat/messages/${activeChat}`);
        setMessages(res.data || []);
      } catch (error) {
        console.error("Message load error:", error);
      }
    };

    fetchMessages();
  }, [activeChat]);

  // ================= CREATE SESSION =================
  const createNewSession = async () => {
    const res = await API.post("/chat/session", {
      title: prompt.substring(0, 40) || "New Chat",
    });

    const newId = res.data.session_id;

    setActiveChat(newId);
    setMessages([]); // important

    const sessionsRes = await API.get("/chat/sessions");
    setSessions(sessionsRes.data);

    return newId;
  };

  // ================= GENERATE =================
  const generateContent = async () => {
    if (!prompt.trim()) return;

    setLoading(true);

    let sessionId = activeChat;
    if (!sessionId) {
      sessionId = await createNewSession();
    }

    if (!sessionId) {
      setLoading(false);
      return;
    }

    const userMessage = {
      role: "user",
      message: `${prompt}\nTone: ${tone}`,
    };

    setMessages((prev) => [...prev, userMessage]);
    setPrompt("");

    try {
      const res = await API.post("/chat/message", {
        session_id: sessionId,
        message: userMessage.message,
        use_case: useCase,
      });

      const fullText = res.data.assistant_message;

      setMessages((prev) => [
        ...prev,
        { role: "assistant", message: "" },
      ]);

      let index = 0;
      const words = fullText.split(" ");

      const interval = setInterval(() => {
        index++;

        setMessages((prev) => {
          const updated = [...prev];
          updated[updated.length - 1].message = words
            .slice(0, index)
            .join(" ");
          return updated;
        });

        if (index >= words.length) {
          clearInterval(interval);
          setLoading(false);
        }
      }, 18);

    } catch (error) {
      console.error("Generation error:", error);
      setLoading(false);
    }
  };

  // ================= REGENERATE =================
  const regenerateResponse = async () => {
    if (!activeChat || messages.length < 2) return;

    const lastUserMessage = [...messages]
      .reverse()
      .find((msg) => msg.role === "user");

    if (!lastUserMessage) return;

    setLoading(true);

    try {
      const res = await API.post("/chat/message", {
        session_id: activeChat,
        message: lastUserMessage.message,
        use_case: useCase,
      });

      const fullText = res.data.assistant_message;

      setMessages((prev) => {
        const updated = [...prev];
        if (updated[updated.length - 1]?.role === "assistant") {
          updated.pop();
        }
        return [...updated, { role: "assistant", message: "" }];
      });

      let index = 0;
      const words = fullText.split(" ");

      const interval = setInterval(() => {
        index++;

        setMessages((prev) => {
          const updated = [...prev];
          updated[updated.length - 1].message = words
            .slice(0, index)
            .join(" ");
          return updated;
        });

        if (index >= words.length) {
          clearInterval(interval);
          setLoading(false);
        }
      }, 18);

    } catch (error) {
      console.error("Regenerate error:", error);
      setLoading(false);
    }
  };

  return (
    <div className="d-flex" style={{ height: "100vh", overflow: "hidden" }}>
      <Sidebar
        sessions={sessions}
        activeChat={activeChat}
        setActiveChat={setActiveChat}
        setMessages={setMessages}
        setPrompt={setPrompt}
        setSessions={setSessions}
      />

      <div className="d-flex flex-column flex-grow-1 overflow-hidden">
        <Topbar user={user} />

        <div className="d-flex flex-column flex-grow-1 overflow-hidden">
          <ChatWindow
            messages={messages}
            loading={loading}
            onRegenerate={regenerateResponse}
          />

          <ChatInput
            prompt={prompt}
            setPrompt={setPrompt}
            generateContent={generateContent}
            loading={loading}
            useCase={useCase}
            setUseCase={setUseCase}
            tone={tone}
            setTone={setTone}
          />
        </div>
      </div>
    </div>
  );
}
