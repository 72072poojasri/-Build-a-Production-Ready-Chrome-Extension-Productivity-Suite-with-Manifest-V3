import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";

type Session = {
  name: string;
  urls: string[];
};

const App = () => {
  const [sessions, setSessions] = useState<Record<string, string[]>>({});
  const [notes, setNotes] = useState("");

  // Load saved data
  useEffect(() => {
   chrome.storage.local.get(["sessions", "notes"], (result) => {
  const storedSessions = result.sessions as Record<string, string[]> | undefined;
  const storedNotes = result.notes as string | undefined;

  if (storedSessions) setSessions(storedSessions);
  if (storedNotes) setNotes(storedNotes);
});
  }, []);

  // Save session
  const saveSession = () => {
    const name = prompt("Enter session name");
    if (!name) return;

    chrome.tabs.query({ currentWindow: true }, (tabs) => {
      const urls = tabs.map((t) => t.url || "");
      const newSessions = { ...sessions, [name]: urls };

      chrome.storage.local.set({ sessions: newSessions }, () => {
        setSessions(newSessions);
      });
    });
  };

  // Restore session
  const restoreSession = (urls: string[]) => {
    chrome.windows.create({
      url: urls
    });
  };

  // Save notes
  const saveNotes = () => {
    chrome.storage.local.set({ notes });
  };

  // Open options page
  const openOptions = () => {
    chrome.runtime.openOptionsPage();
  };

  return (
  <div
    style={{
      width: 320,
      padding: 15,
      background: "white",
      borderRadius: 10,
      boxShadow: "0 4px 12px rgba(0,0,0,0.15)"
    }}
  >
    <h3 style={{ marginBottom: 10 }}>📦 Productivity Suite</h3>

    {/* SAVE SESSION */}
    <button
      data-testid="save-session-btn"
      onClick={saveSession}
      style={{
        width: "100%",
        padding: "8px",
        background: "#2563eb",
        color: "white",
        border: "none",
        borderRadius: 6,
        cursor: "pointer",
        marginBottom: 10
      }}
    >
      Save Current Session
    </button>

    {/* SESSION LIST */}
    <div data-testid="sessions-list">
      <h4>Saved Sessions</h4>

      <div style={{ maxHeight: 120, overflowY: "auto" }}>
        {(Object.entries(sessions) as [string, string[]][]).map(
          ([name, urls]) => (
            <div
              key={name}
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 5
              }}
            >
              <span>{name}</span>

              <button
                data-testid={`restore-session-${name}`}
                onClick={() => restoreSession(urls)}
                style={{
                  background: "#10b981",
                  color: "white",
                  border: "none",
                  borderRadius: 4,
                  padding: "3px 8px",
                  cursor: "pointer"
                }}
              >
                Restore
              </button>
            </div>
          )
        )}
      </div>
    </div>

    {/* NOTES */}
    <textarea
      data-testid="notes-textarea"
      value={notes}
      onChange={(e) => setNotes(e.target.value)}
      rows={5}
      placeholder="Write notes..."
      style={{
        width: "100%",
        marginTop: 10,
        borderRadius: 6,
        border: "1px solid #ddd",
        padding: 6
      }}
    />

    <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
      <button
        data-testid="save-notes-btn"
        onClick={saveNotes}
        style={{
          flex: 1,
          background: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: 6,
          padding: "6px"
        }}
      >
        Save Notes
      </button>

      <button
        data-testid="open-options-btn"
        onClick={openOptions}
        style={{
          flex: 1,
          background: "#e5e7eb",
          border: "none",
          borderRadius: 6,
          padding: "6px"
        }}
      >
        Settings
      </button>
    </div>
  </div>
);
};

createRoot(document.getElementById("root")!).render(<App />);