import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";

const NewTab = () => {
  const [notes, setNotes] = useState("");
  const [sessions, setSessions] = useState<Record<string, string[]>>({});

  useEffect(() => {
    chrome.storage.local.get(["notes", "sessions"], (data) => {
      setNotes((data.notes as string) || "");
      setSessions((data.sessions as Record<string, string[]>) || {});
    });
  }, []);

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.title}>Productivity Suite</h1>

        <div style={styles.grid}>
          {/* NOTES WIDGET */}
          <div style={styles.card} data-testid="widget-notes">
            <h2 style={styles.cardTitle}>Your Notes</h2>
            <div style={styles.notesBox}>
              {notes ? notes : "No notes saved yet"}
            </div>
          </div>

          {/* SESSIONS WIDGET */}
          <div style={styles.card} data-testid="widget-sessions">
            <h2 style={styles.cardTitle}>Saved Sessions</h2>

            {Object.keys(sessions).length === 0 ? (
              <p>No sessions saved</p>
            ) : (
              <ul style={styles.sessionList}>
                {Object.keys(sessions).map((name) => (
                  <li key={name} style={styles.sessionItem}>
                    {name}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  page: {
    margin: 0,
    padding: 0,
    height: "100vh",
    background: "linear-gradient(135deg,#eef2ff,#f8fafc)",
    fontFamily: "Arial, sans-serif"
  },

  container: {
    maxWidth: "900px",
    margin: "40px auto",
    padding: "20px"
  },

  title: {
    textAlign: "center",
    marginBottom: "30px"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px"
  },

  card: {
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 6px 18px rgba(0,0,0,0.1)"
  },

  cardTitle: {
    marginBottom: "10px"
  },

  notesBox: {
    whiteSpace: "pre-wrap",
    lineHeight: "1.5",
    maxHeight: "200px",
    overflowY: "auto",
    background: "#f1f5f9",
    padding: "10px",
    borderRadius: "6px"
  },

  sessionList: {
    paddingLeft: "20px"
  },

  sessionItem: {
    marginBottom: "8px"
  }
};

createRoot(document.getElementById("root")!).render(<NewTab />);