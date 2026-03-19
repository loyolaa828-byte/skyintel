"use client";
import { useEffect, useState } from "react";

export default function Countdown() {
  // June 25, 2026 at 5:00 PM EST
  const target = new Date("2026-06-25T17:00:00-05:00").getTime();

  const [time, setTime] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      const diff = target - now;

      if (diff <= 0) {
        clearInterval(interval);
        return;
      }

      setTime({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{
      height: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      background: "#000814",
      color: "white",
      fontFamily: "Arial",
      textAlign: "center"
    }}>
      <h1 style={{ fontSize: "3.5rem", marginBottom: "10px", letterSpacing: "2px" }}>
        SKYINTEL
      </h1>

      <h2 style={{ fontSize: "2rem", marginBottom: "30px" }}>
        Node #001 Launch
      </h2>

      <h3 style={{ fontSize: "2.5rem" }}>
        {time.days}d {time.hours}h {time.minutes}m {time.seconds}s
      </h3>

      <p style={{ marginTop: "20px", opacity: 0.7 }}>
        Launching June 25th, 2026 @ 5:00 PM EST
      </p>
    </div>
  );
}
