import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const handleLogin = () => {
    // Simple validation (you can connect DB later)
    if (username === "Rahul" && password === "1007") {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("username", username);
      navigate("/products");
    } else {
      alert("Invalid username or password");
    }
  };
const handleSignupRedirect = () => {
    navigate("/signup");
  };
  return (
    <>
      <Header />
      <div style={{ textAlign: "center", padding: "120px" }}>
        <h2>Login</h2>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}/>
        <br /><br />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br /><br />
        <button onClick={handleLogin}>Login</button>
        <br /><br />
        {/* 🔹 Signup option */}
        <p>Don't have an account?</p>
        <button onClick={handleSignupRedirect}>Signup</button>
      </div>
      <Footer />
    </>
  );
}
export default Login;