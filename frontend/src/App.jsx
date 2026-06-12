import React, { useState } from "react";
import Signup from "./Signup.jsx";
import Login from "./Login.jsx";

// App is the root component — it switches between Signup and Login
export default function App() {
  // showSignup = true → show Signup page
  // showSignup = false → show Login page
  const [showSignup, setShowSignup] = useState(true);

  return (
    <div style={styles.page}>
      {/* Show Signup or Login based on state */}
      {showSignup ? (
        <Signup onSwitch={() => setShowSignup(false)} />
      ) : (
        <Login onSwitch={() => setShowSignup(true)} />
      )}
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
};
