import { useState } from "react";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (!email || !password) {
      setError("❌ All fields are required!");
    } else {
      setError("✔ Login Successful!");
    }
  };

  return (
    <div style={{
      maxWidth: "400px",
      margin: "40px auto",
      padding: "30px",
      borderRadius: "12px",
      backgroundColor: "#f0f4f8",
      boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
      textAlign: "center",
      fontFamily: "Arial, sans-serif"
    }}>
      <h2 style={{ marginBottom: "20px", color: "#1E90FF" }}>Login</h2>

      <input 
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{
          width: "90%",
          padding: "12px",
          marginBottom: "15px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          fontSize: "16px"
        }}
      /><br/>

      <input 
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{
          width: "90%",
          padding: "12px",
          marginBottom: "20px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          fontSize: "16px"
        }}
      /><br/>

      <button 
        onClick={handleLogin}
        style={{
          padding: "12px 25px",
          fontSize: "16px",
          backgroundColor: "#1E90FF",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          transition: "0.3s"
        }}
        onMouseOver={(e) => e.target.style.backgroundColor = "#0b6fc1"}
        onMouseOut={(e) => e.target.style.backgroundColor = "#1E90FF"}
      >
        Login
      </button>

      {error && <p style={{ marginTop: "15px", color: error.includes("❌") ? "red" : "green" }}>{error}</p>}
    </div>
  );
}

export default LoginForm;
