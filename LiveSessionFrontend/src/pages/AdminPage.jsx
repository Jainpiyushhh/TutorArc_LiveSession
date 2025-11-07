import React, { useState, useEffect, useRef } from "react";

export default function AdminPage() {
  const [session, setSession] = useState(null);
  const videoRef = useRef(null);

  async function handleStart() {
    const res = await fetch("/api/sessions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "admin" }),
    });
    const data = await res.json();
    setSession(data);
  }

  
  useEffect(() => {
    if (!session) return; 

    async function enableCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            width: { ideal: 640 },
            height: { ideal: 480 },
            facingMode: "user",
          },
          audio: false,
        });

        if (videoRef.current) {
          videoRef.current.srcObject = stream;

          await videoRef.current.play().catch((err) => {
            console.log("PLAY ERROR:", err);
          });
        }
      } catch (err) {
        console.error("Camera Error:", err);
        alert("Please allow camera access in your browser.");
      }
    }

    enableCamera();
  }, [session]); 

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
            ref={videoRef}
            autoPlay
            playsInline
            muted
            style={{
              marginTop: 20,
              width: "720px",
              height: "480px",
              background: "black",
              borderRadius: 8,
              boxShadow: "0 0 10px #ccc",
              objectFit: "cover",
              transform: "scaleX(-1)",
            }}
          />
        </div>
      )}
    </div>
  );
}
