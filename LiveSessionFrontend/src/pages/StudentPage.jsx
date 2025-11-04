import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import videoFile from "../assets/demo.mp4";

export default function StudentPage() {
  const { uniqueId } = useParams();
  const [session, setSession] = useState(null);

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

  if (!session) return <div style={{ padding: 30 }}>Loading session...</div>;

  return (
    <div style={{ padding: 40, fontFamily: "sans-serif" }}>
      <h2>Student View — Watch Session</h2>
      <p>
        <strong>Session Type:</strong> {session.type}
      </p>

      <video
        controls
        width="720"
        style={{ borderRadius: 8, boxShadow: "0 0 10px #ccc" }}
      >
        <source src={videoFile} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
}



