import { useNavigate } from "react-router-dom";

function AdminLogin({ setRole }) {
  const navigate = useNavigate();

  const handleLogin = () => {
    setRole("admin");
    navigate("/admin");
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <h2>Admin Login</h2>
        <input type="text" placeholder="Admin Username" />
        <input type="password" placeholder="Password" />
        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
}

export default AdminLogin;
