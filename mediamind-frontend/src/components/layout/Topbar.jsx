export default function Topbar({ user }) {
  return (
    <div
      className="d-flex justify-content-between align-items-center px-5 py-3"
      style={{
        background: "var(--bg-topbar)",
        color: "var(--text-main)",
        borderBottom: "1px solid var(--border-color)",
        backdropFilter: "blur(10px)",
        transition: "all 0.3s ease",
      }}
    >
      <h5
        className="m-0 fw-semibold"
        style={{
          color: "var(--text-main)",
          letterSpacing: "0.3px",
        }}
      >
        AI Workspace
      </h5>

      {user && (
        <div className="d-flex align-items-center gap-3">
          <div
            style={{
              width: "38px",
              height: "38px",
              borderRadius: "50%",
              overflow: "hidden",
              border: "2px solid var(--border-color)",
              background: "var(--bg-card)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <img
              src={
                user.profile_picture ||
                `https://ui-avatars.com/api/?name=${user.name}`
              }
              alt="profile"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </div>

          <span
            className="fw-medium"
            style={{
              color: "var(--text-main)",
              fontSize: "15px",
            }}
          >
            {user.name}
          </span>
        </div>
      )}
    </div>
  );
}
