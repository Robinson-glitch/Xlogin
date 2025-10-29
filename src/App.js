import logo from './logo.svg';
import './App.css'; 
import React, { useState } from "react";

function App() {
 
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    // Validation for empty fields
    if (!username || !password) {
      setError("Username and password are required.");
      return;
    }

    // Fake authentication logic
    if (username === "user" && password === "password") {
      setLoggedInUser(username);
    } else {
      setError("Invalid username or password");
    }
  };

  if (loggedInUser) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h2>Welcome, {loggedInUser}</h2>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        width: "300px",
        margin: "100px auto",
        display: "flex",
        flexDirection: "column",
        gap: "10px",
      }}
    >
      <label>
        Username
      </label>
      <input
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <label>
        Password
      </label>
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button type="submit">Login</button>

      {error && (
        <p style={{ color: "red" }}>{error}</p>
      )}
    </form>
  );
}



export default App;
