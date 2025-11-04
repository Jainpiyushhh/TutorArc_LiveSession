import React, { useState } from "react";
import videoFile from "../assets/demo.mp4";

export default function AdminPage() {
  const [session, setSession] = useState(null);

  async function handleStart() {
    const res = await fetch("/api/sessions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "admin" }),
    });
    const data = await res.json();
    setSession(data);
  }

  return (
    <div style={{ padding: 40, fontFamily: "sans-serif" }}>
      <h2>Admin Panel — Start Live Session</h2>

      <button
        onClick={handleStart}
        style={{
          padding: "10px 20px",
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        START SESSION
      </button>

      {session && (
        <div style={{ marginTop: 30 }}>
          <p>
            <strong>Share this session link with student:</strong>
            <br />
            <a href={session.userurl} target="_blank" rel="noreferrer">
              {session.userurl}
            </a>
          </p>

          <video
            controls
            width="720"
            style={{ marginTop: 20, borderRadius: 8, boxShadow: "0 0 10px #ccc" }}
          >
            <source src={videoFile} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      )}
    </div>
  );
}
