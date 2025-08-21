import React, { useState, useEffect, useRef } from "react";

const mockActivities = [
  { id: 1, text: "Project Alpha was updated", time: "2 hours ago" },
  { id: 2, text: "New task assigned to you", time: "1 day ago" },
  { id: 3, text: "Profile settings saved", time: "3 days ago" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef();

  
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header
      style={{
        backgroundColor: "#f3f4f6",
        padding: "1rem 2rem",
        boxShadow: "0 2px 4px rgb(0 0 0 / 0.05)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        position: "relative",
      }}
    >
      <h1 style={{ fontWeight: "700", fontSize: "1.5rem" }}>Dashboard</h1>

      <div style={{ position: "relative" }} ref={dropdownRef}>
       
        <button
          onClick={() => setOpen(!open)}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            fontSize: "1.5rem",
            position: "relative",
          }}
          aria-label="Toggle notifications"
        >
          🔔
         
          <span
            style={{
              position: "absolute",
              top: 0,
              right: 0,
              width: 8,
              height: 8,
              backgroundColor: "red",
              borderRadius: "50%",
            }}
          ></span>
        </button>

        
        {open && (
          <div
            style={{
              position: "absolute",
              right: 0,
              top: "calc(100% + 8px)",
              backgroundColor: "white",
              boxShadow: "0 4px 12px rgb(0 0 0 / 0.1)",
              borderRadius: "6px",
              width: 280,
              zIndex: 100,
              padding: "0.5rem 0",
            }}
          >
            <div
              style={{
                borderBottom: "1px solid #ddd",
                padding: "0.5rem 1rem",
                fontWeight: "600",
              }}
            >
              Notifications
            </div>
            <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {mockActivities.map(({ id, text, time }) => (
                <li
                  key={id}
                  style={{
                    padding: "0.5rem 1rem",
                    borderBottom: id !== mockActivities.length ? "1px solid #eee" : "none",
                    fontSize: "0.9rem",
                    color: "#333",
                  }}
                >
                  <div>{text}</div>
                  <small style={{ color: "#777" }}>{time}</small>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
