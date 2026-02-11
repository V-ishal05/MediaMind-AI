import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Copy, RotateCcw } from "lucide-react";

export default function MessageBubble({
  message,
  isLastAssistant,
  onRegenerate,
}) {
  if (!message || !message.role) return null;

  const isAssistant = message.role === "assistant";

  const copyToClipboard = () => {
    if (message.message) {
      navigator.clipboard.writeText(message.message);
    }
  };

  return (
    <div
      style={{
        marginBottom: "20px",
        padding: "20px",
        borderRadius: "16px",
        background: isAssistant
          ? "var(--bg-card)"
          : "rgba(99,102,241,0.15)",
        border: "1px solid var(--border-color)",
        color: "var(--text-main)",
        position: "relative",
        transition: "all 0.3s ease",
      }}
    >
      <ReactMarkdown remarkPlugins={[remarkGfm]}>
        {message.message || ""}
      </ReactMarkdown>

      {/* Assistant Controls */}
      {isAssistant && (
        <div
          style={{
            position: "absolute",
            top: "12px",
            right: "12px",
            display: "flex",
            gap: "8px",
          }}
        >
          <button
            className="btn btn-sm"
            style={{
              background: "var(--hover-bg)",
              color: "var(--text-main)",
              border: "1px solid var(--border-color)",
            }}
            onClick={copyToClipboard}
          >
            <Copy size={14} />
          </button>

          {isLastAssistant && onRegenerate && (
            <button
              className="btn btn-sm"
              style={{
                background: "var(--hover-bg)",
                color: "var(--text-main)",
                border: "1px solid var(--border-color)",
              }}
              onClick={onRegenerate}
            >
              <RotateCcw size={14} />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
