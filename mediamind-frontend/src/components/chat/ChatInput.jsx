export default function ChatInput({
  prompt,
  setPrompt,
  generateContent,
  loading,
  useCase,
  setUseCase,
  tone,
  setTone,
}) {
  return (
    <div
      className="p-4"
      style={{
        borderTop: "1px solid #ECEFF5",
        background: "#FFFFFF",
      }}
    >
      <div className="d-flex gap-3 align-items-center flex-wrap">

        {/* Use Case */}
        <select
          className="form-select"
          style={{ maxWidth: "180px" }}
          value={useCase}
          onChange={(e) => setUseCase(e.target.value)}
        >
          <option value="linkedin">LinkedIn</option>
          <option value="coldemail">Cold Email</option>
          <option value="twitter">Twitter</option>
          <option value="general_social">Social Media</option>
          <option value="marketing_ads">Marketing Ads</option>
          <option value="general">General Chat</option>
        </select>

        {/* Tone Dropdown */}
        <select
          className="form-select"
          style={{ maxWidth: "160px" }}
          value={tone}
          onChange={(e) => setTone(e.target.value)}
        >
          <option value="Professional">Professional</option>
          <option value="Casual">Casual</option>
          <option value="Friendly">Friendly</option>
          <option value="Persuasive">Persuasive</option>
          <option value="Humorous">Humorous</option>
          <option value="Formal">Formal</option>
        </select>

        {/* Input */}
        <input
          className="form-control"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Type your message..."
        />

        {/* Send */}
        <button
          className="btn btn-primary"
          onClick={generateContent}
          disabled={loading}
        >
          Send
        </button>
      </div>
    </div>
  );
}
