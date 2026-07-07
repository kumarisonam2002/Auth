import React, { useState } from "react";
import axios from "axios";

// This component handles the Login form
export default function Login({ onSwitch }) {
  // useState stores whatever the user types
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  // Called when user clicks "Login"
  const handleLogin = async () => {
    // Send POST request to our Express backend
    const response = await axios.post("https://auth-131s.onrender.com/login", {
      email,
      password,
    });

    // Show the message from backend (welcome or error)
    setMessage(response.data.message);
  };

  return (
    <div style={styles.card}>
      <h2 style={styles.title}>Welcome Back</h2>

      <input
        style={styles.input}
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        style={styles.input}
        placeholder="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button style={styles.button} onClick={handleLogin}>
        Login
      </button>

      {/* Show message from backend */}
      {message && <p style={styles.message}>{message}</p>}

      <p style={styles.link}>
        Don't have an account?{" "}
        <span onClick={onSwitch} style={styles.linkText}>
          Sign Up
        </span>
      </p>
    </div>
  );
}

const styles = {
  card: {
    background: "#fff",
    padding: "40px",
    borderRadius: "12px",
    boxShadow: "0 4px 24px rgba(0,0,0,0.10)",
    width: "360px",
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },
  title: {
    margin: 0,
    fontSize: "24px",
    fontWeight: "700",
    color: "#1a1a2e",
    textAlign: "center",
  },
  input: {
    padding: "12px 14px",
    borderRadius: "8px",
    border: "1.5px solid #ddd",
    fontSize: "15px",
    outline: "none",
  },
  button: {
    padding: "12px",
    background: "#4f46e5",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    marginTop: "4px",
  },
  message: {
    textAlign: "center",
    color: "#4f46e5",
    fontWeight: "500",
    margin: 0,
  },
  link: { textAlign: "center", color: "#666", margin: 0, fontSize: "14px" },
  linkText: { color: "#4f46e5", cursor: "pointer", fontWeight: "600" },
};
