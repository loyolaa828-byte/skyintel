import Link from "next/link";

export default function Home() {
  return (
    <main
      style={{
        padding: "2rem",
        fontFamily: "Arial, sans-serif",
        maxWidth: "650px",
        margin: "0 auto",
      }}
    >
      {/* SkyIntel Brand Header */}
      <h1
        style={{
          fontSize: "3rem",
          fontWeight: "900",
          letterSpacing: "-1px",
          marginBottom: "0.25rem",
        }}
      >
        SkyIntel
      </h1>

      <p style={{ fontSize: "1.1rem", marginBottom: "1.5rem" }}>
        Distributed Weather Intelligence Network
      </p>

      {/* Node Progress Bar (9%) */}
      <div
        style={{
          marginTop: "1rem",
          width: "100%",
          height: "22px",
          background: "#f0f0f0",
          border: "2px solid #999",
          borderRadius: "12px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: "9%", // 9% progress
            height: "100%",
            background: "#00a000",
          }}
        ></div>
      </div>

      <p
        style={{
          marginTop: "0.5rem",
          fontWeight: "bold",
          color: "#555",
          fontSize: "1.1rem",
        }}
      >
        Node #001 Status: 9% Complete — We're working on funding the lightning detector
      </p>

      {/* Countdown Link */}
      <Link
        href="/countdown"
        style={{
          display: "inline-block",
          marginTop: "2rem",
          padding: "0.75rem 1.25rem",
          background: "#0070f3",
          color: "white",
          borderRadius: "8px",
          textDecoration: "none",
          fontWeight: "bold",
        }}
      >
        View Countdown
      </Link>

      {/* Ko‑fi Donation Button */}
      <a
        href="https://ko-fi.com/skyintel"
        target="_blank"
        style={{
          display: "inline-block",
          marginTop: "1rem",
          padding: "0.75rem 1.25rem",
          background: "#ff5f5f",
          color: "white",
          borderRadius: "8px",
          textDecoration: "none",
          fontWeight: "bold",
        }}
      >
        Donate on Ko‑fi
      </a>
    </main>
  );
}
