import React, { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";

export default function StudentPage() {
  const { uniqueId } = useParams();
  const [session, setSession] = useState(null);
  const videoRef = useRef(null);

  useEffect(() => {
    async function fetchSession() {
      const res = await fetch(`/api/sessions/${uniqueId}`);
      if (res.ok) {
        const data = await res.json();
        setSession(data);
      }
    }
    fetchSession();
  }, [uniqueId]);

  
  useEffect(() => {
    async function startCamera() {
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

          
          await videoRef.current.play().catch((e) => console.log("Play error:", e));
        }
      } catch (err) {
        console.error("Camera Error:", err);
        alert("Please allow camera permission in your browser settings.");
      }
    }

    startCamera();
  }, []);

  if (!session) return <div style={{ padding: 30 }}>Loading session...</div>;

  return (
    <div style={{ padding: 40, fontFamily: "sans-serif" }}>
      <h2>Student View — Watching Live</h2>

      <p>
        <strong>Session Type:</strong> {session.type}
      </p>

      {/* ✅ LIVE WEBCAM */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        width="720"
        style={{
          borderRadius: 8,
          boxShadow: "0 0 10px #ccc",
          backgroundColor: "black",
          height: "480px",
          objectFit: "cover", 
          transform: "scaleX(-1)", 
        }}
      />
    </div>
  );
}


