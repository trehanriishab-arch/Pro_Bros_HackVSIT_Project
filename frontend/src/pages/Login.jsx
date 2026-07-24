import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = () => {
    if (!email.trim() || !password.trim()) {
      setMessage("Please enter both email and password.");
      return;
    }

    const result = login(email, password);

    if (result.success) {
      navigate("/dashboard");
    } else {
      setMessage(result.message);
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#0f172a",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "40px",
          borderRadius: "15px",
          width: "380px",
          textAlign: "center",
        }}
      >
        <h1>SustainEdu</h1>

        <p
          style={{
            fontSize: "14px",
            color: "#555",
            marginTop: "15px",
            lineHeight: "1.5",
          }}
        >
          <strong>First Time?</strong>
          <br />
          Enter your email and create a password.
          <br />
          Your account will be created automatically.
          <br />
          <br />
          <strong>Already have an account?</strong>
          <br />
          Login using the same email and password.
        </p>

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "20px",
          }}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "15px",
          }}
        />

        {message && (
          <p
            style={{
              color: "red",
              marginTop: "15px",
              fontSize: "14px",
            }}
          >
            {message}
          </p>
        )}

        <button
          onClick={handleLogin}
          style={{
            marginTop: "20px",
            width: "100%",
            padding: "12px",
            background: "#16a34a",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Login / Create Account
        </button>
      </div>
    </div>
  );
}

export default Login;