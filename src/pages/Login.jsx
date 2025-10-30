import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

function LoginRegister({ setCurrentUser }) {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();

  // Handle Login
  const handleLogin = () => {
    let users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find((u) => u.username === username);

    if (!user) return alert("User does not exist! Please register first.");
    if (user.password !== password) return alert("Invalid credentials!");

    // Successful login
    localStorage.setItem("currentUser", JSON.stringify(user));
    setCurrentUser(user);
    navigate("/"); // Redirect to Home page
  };

  // Handle Register
  const handleRegister = () => {
    if (!username || !email || !password || !confirmPassword) {
      return alert("Please fill all fields");
    }

    if (password !== confirmPassword) return alert("Passwords do not match");

    let users = JSON.parse(localStorage.getItem("users")) || [];
    const existingUser = users.find((u) => u.username === username);
    if (existingUser) return alert("Username already exists!");

    const newUser = { username, email, password };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration successful!");
    setIsRegister(false); // Switch back to login
    setUsername("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
  };

  return (
    <div className="form-container">
      {isRegister ? (
        <>
          <h2>Register</h2>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          <button onClick={handleRegister}>Register</button>
          <p style={{ marginTop: "12px", textAlign: "center" }}>
            Already have an account?{" "}
            <span
              onClick={() => setIsRegister(false)}
              style={{ color: "#3498db", cursor: "pointer", fontWeight: "bold" }}
            >
              Login
            </span>
          </p>
        </>
      ) : (
        <>
          <h2>Login</h2>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button onClick={handleLogin}>Submit</button>
          <p style={{ marginTop: "12px", textAlign: "center" }}>
            Don't have an account?{" "}
            <span
              onClick={() => setIsRegister(true)}
              style={{ color: "#3498db", cursor: "pointer", fontWeight: "bold" }}
            >
              Register
            </span>
          </p>
        </>
      )}
    </div>
  );
}

export default LoginRegister;
