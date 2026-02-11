import { useEffect, useRef, useState } from "react";
import MessageBubble from "./MessageBubble";

export default function ChatWindow({ messages = [], loading, onRegenerate }) {
  const bottomRef = useRef(null);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // Detect theme
  useEffect(() => {
    const checkTheme = () => {
      setIsDark(document.documentElement.classList.contains("dark"));
    };

    checkTheme();

    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  const features = [
    "Generate High-Converting Content",
    "Create LinkedIn & Blog Posts",
    "Professional Email Drafting",
    "AI-Powered Marketing Copy",
    "Smart Auto Titles & Memory",
  ];

  const safeMessages = Array.isArray(messages)
    ? messages.filter((msg) => msg && msg.role)
    : [];

  return (
    <div
      style={{
        flex: 1,
        overflowY: "auto",
        padding: "40px",
        background: "var(--bg-main)",
        color: "var(--text-main)",
        position: "relative",
        transition: "all 0.3s ease",
      }}
    >
      {/* PREMIUM THEME-AWARE GLOW */}
      <div
        style={{
          position: "absolute",
          top: "-200px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "700px",
          height: "700px",
          background: isDark
            ? "radial-gradient(circle, rgba(99,102,241,0.18), transparent 70%)"
            : "radial-gradient(circle, rgba(99,102,241,0.12), transparent 70%)",
          filter: "blur(100px)",
          pointerEvents: "none",
          zIndex: 0,
          transition: "all 0.4s ease",
        }}
      />

      {/* CONTENT LAYER */}
      <div style={{ position: "relative", zIndex: 1 }}>
        {safeMessages.length === 0 ? (
          <div style={{ textAlign: "center", marginTop: "80px" }}>
            <h2
              style={{
                fontWeight: "700",
                fontSize: "32px",
                marginBottom: "10px",
              }}
            >
              Welcome to MediaMind AI
            </h2>

            <p
              style={{
                color: "var(--text-muted)",
                marginBottom: "40px",
              }}
            >
              Your intelligent AI workspace for next-level productivity.
            </p>

            <div
              style={{
                maxWidth: "600px",
                margin: "0 auto",
                padding: "30px",
                borderRadius: "20px",
                background: "var(--bg-card)",
                border: "1px solid var(--border-color)",
                backdropFilter: "blur(20px)",
              }}
            >
              <div style={{ height: "120px", overflow: "hidden" }}>
                <div style={{ animation: "scrollText 12s linear infinite" }}>
                  {features.map((item, index) => (
                    <div
                      key={index}
                      style={{
                        padding: "10px 0",
                        fontWeight: "500",
                        color: "var(--text-main)",
                      }}
                    >
                      ✨ {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <p
              style={{
                marginTop: "40px",
                color: "var(--text-muted)",
                fontSize: "14px",
              }}
            >
              Start typing below to begin your conversation.
            </p>
          </div>
        ) : (
          <>
            {safeMessages.map((msg, index) => {
              const isLastAssistant =
                msg.role === "assistant" &&
                index === safeMessages.length - 1;

              return (
                <MessageBubble
                  key={index}
                  message={msg}
                  isLastAssistant={isLastAssistant}
                  onRegenerate={isLastAssistant ? onRegenerate : null}
                />
              );
            })}

            {loading && (
              <div
                style={{
                  marginTop: "20px",
                  color: "var(--text-muted)",
                  fontWeight: "500",
                }}
              >
                AI is typing...
              </div>
            )}
          </>
        )}

        <div ref={bottomRef} />
      </div>
    </div>
  );
}
