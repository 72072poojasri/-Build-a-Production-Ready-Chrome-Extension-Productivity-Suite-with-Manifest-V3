import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";

const App = () => {
  const [hostname, setHostname] = useState("");
  const [blockedSites, setBlockedSites] = useState<string[]>([]);

  // Load existing blocked sites
  useEffect(() => {
    chrome.storage.sync.get(["blockedSites"], (result) => {
      const sites = result.blockedSites as string[] | undefined;
      if (sites) setBlockedSites(sites);
    });
  }, []);

  // Add new hostname
  const addHostname = () => {
    if (!hostname) return;

    const updated = [...blockedSites, hostname];

    chrome.storage.sync.set({ blockedSites: updated }, () => {
      setBlockedSites(updated);
      setHostname("");
    });
  };

  const exportData = () => {
    chrome.storage.local.get(["sessions", "notes"], (localData) => {
      chrome.storage.sync.get(["blockedSites"], (syncData) => {
        const data = {
          sessions: localData.sessions || {},
          notes: localData.notes || "",
          blockedSites: syncData.blockedSites || []
        };

        const blob = new Blob([JSON.stringify(data, null, 2)], {
          type: "application/json"
        });

        const url = URL.createObjectURL(blob);

        if (typeof chrome.downloads !== "undefined") {
          chrome.downloads.download(
            {
              url: url,
              filename: "productivity_suite_export.json",
              saveAs: true
            },
            () => {
              URL.revokeObjectURL(url);
            }
          );
        } else {
          alert("Downloads API not available. Reload extension.");
        }
      });
    });
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.title}>Productivity Suite Settings</h1>

        {/* BLOCK ADD SECTION */}
        <div style={styles.card}>
          <h2 style={styles.sectionTitle}>Website Blocker</h2>

          <div style={styles.inputRow}>
            <input
              data-testid="block-hostname-input"
              placeholder="Enter hostname (example.com)"
              value={hostname}
              onChange={(e) => setHostname(e.target.value)}
              style={styles.input}
            />

            <button
              data-testid="add-block-btn"
              onClick={addHostname}
              style={styles.addButton}
            >
              Add
            </button>
          </div>

          <h3 style={styles.listTitle}>Blocked Sites</h3>

          <ul data-testid="blocked-sites-list" style={styles.list}>
            {blockedSites.length === 0 ? (
              <p style={styles.empty}>No blocked sites</p>
            ) : (
              blockedSites.map((site, index) => (
                <li key={index} style={styles.listItem}>
                  {site}
                </li>
              ))
            )}
          </ul>
        </div>

        {/* EXPORT SECTION */}
        <div style={styles.card}>
          <h2 style={styles.sectionTitle}>Data Management</h2>

          <button
            data-testid="export-data-btn"
            onClick={exportData}
            style={styles.exportButton}
          >
            Export All Data
          </button>
        </div>
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  page: {
    background: "linear-gradient(135deg,#eef2ff,#f8fafc)",
    minHeight: "100vh",
    fontFamily: "Arial, sans-serif",
    padding: "40px 0"
  },

  container: {
    maxWidth: "700px",
    margin: "auto",
    padding: "20px"
  },

  title: {
    textAlign: "center",
    marginBottom: "30px"
  },

  card: {
    background: "white",
    borderRadius: "12px",
    padding: "25px",
    marginBottom: "25px",
    boxShadow: "0 6px 18px rgba(0,0,0,0.1)"
  },

  sectionTitle: {
    marginBottom: "15px"
  },

  inputRow: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px"
  },

  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "14px"
  },

  addButton: {
    padding: "10px 18px",
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  },

  listTitle: {
    marginBottom: "10px"
  },

  list: {
    paddingLeft: "20px"
  },

  listItem: {
    marginBottom: "6px"
  },

  empty: {
    color: "#777"
  },

  exportButton: {
    padding: "12px 20px",
    background: "#10b981",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  }
};

createRoot(document.getElementById("root")!).render(<App />);