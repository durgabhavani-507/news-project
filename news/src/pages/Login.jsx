import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";

function Login({ setRole }) {
  const { role } = useParams();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!email || !password) {
      alert("Enter credentials");
      return;
    }

    if (role === "admin") {
      if (email === "admin@gmail.com" && password === "admin123") {
        setRole("admin");
        navigate("/admin");
      } else {
        alert("Invalid admin credentials");
      }
    }

    if (role === "user") {
      setRole("user");
      navigate("/user");
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <h2>{role === "admin" ? "Admin Login" : "User Login"}</h2>

        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
}

export default Login;
