export default function DonatePage() {
  return (
    <main
      style={{
        padding: "2rem",
        fontFamily: "Arial, sans-serif",
        maxWidth: "650px",
        margin: "0 auto",
      }}
    >
      <h1
        style={{
          fontSize: "2.5rem",
          fontWeight: "900",
          marginBottom: "1rem",
        }}
      >
        Support SkyIntel
      </h1>

      <p style={{ fontSize: "1.1rem", marginBottom: "1rem" }}>
        SkyIntel is a community‑driven weather intelligence network. Node #001 is
        currently in development, and we’re working toward our first major goal:
      </p>

      <h2
        style={{
          fontSize: "1.5rem",
          fontWeight: "700",
          marginTop: "1rem",
          marginBottom: "1rem",
        }}
      >
        ⚡ Fund the Lightning Detector
      </h2>

      <p style={{ fontSize: "1.05rem", marginBottom: "1.5rem" }}>
        Every contribution helps bring SkyIntel Node #001 online. Once funded,
        the lightning detector will allow real‑time storm tracking and
        community‑powered weather alerts.
      </p>

      {/* Funding Progress */}
      <h2
        style={{
          fontSize: "1.4rem",
          fontWeight: "700",
          marginTop: "2rem",
          marginBottom: "0.75rem",
        }}
      >
        Funding Progress
      </h2>

      <div
        style={{
          width: "100%",
          height: "22px",
          background: "#f0f0f0",
          border: "2px solid #999",
          borderRadius: "12px",
          overflow: "hidden",
          marginBottom: "0.5rem",
        }}
      >
        <div
          style={{
            width: "9%", // matches homepage
            height: "100%",
            background: "#00a000",
          }}
        ></div>
      </div>

      <p style={{ fontSize: "1.05rem", color: "#555" }}>
        9% funded — Lightning detector goal in progress
      </p>

      {/* Ko‑fi Donation Button */}
      <a
        href="https://ko-fi.com/skyintel"
        target="_blank"
        style={{
          display: "inline-block",
          padding: "0.75rem 1.25rem",
          background: "#ff5f5f",
          color: "white",
          borderRadius: "8px",
          textDecoration: "none",
          fontWeight: "bold",
          fontSize: "1.1rem",
          marginTop: "1.5rem",
        }}
      >
        Donate on Ko‑fi
      </a>

      <p style={{ marginTop: "1.5rem", color: "#555" }}>
        Thank you for supporting SkyIntel’s first operational weather node.
      </p>
    </main>
  );
}
