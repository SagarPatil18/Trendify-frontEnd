import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({ setIsLoggedIn }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // If already logged in, leave the login page immediately
  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn") === "true";
    if (loggedIn) navigate("/", { replace: true });
  }, [navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();

    if (isSignUp) {
      // Register new user
      const users = JSON.parse(localStorage.getItem("users")) || [];
      if (users.find((user) => user.email === trimmedEmail)) {
        setError("Email already exists");
        return;
      }
      users.push({ email: trimmedEmail, password: trimmedPassword });
      localStorage.setItem("users", JSON.stringify(users));
      alert("Sign up successful! Please login.");
      setIsSignUp(false);
      setEmail("");
      setPassword("");
      setError("");
    } else {
      // Login
      const users = JSON.parse(localStorage.getItem("users")) || [];
      const user = users.find(
        (u) => u.email === trimmedEmail && u.password === trimmedPassword
      );
      if (user) {
        localStorage.setItem("isLoggedIn", "true");
        setIsLoggedIn(true);
        navigate("/", { replace: true }); // ensure immediate redirect
      } else {
        setError("Invalid email or password");
      }
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ height: "100vh", backgroundColor: "#8d6666ff" }}
    >
      <form
        onSubmit={handleSubmit}
        className="p-4 rounded"
        style={{ backgroundColor: "#9e8383ff", width: "350px" }}
      >
        <h2 className="mb-3 text-center">{isSignUp ? "Sign Up" : "Sign In"}</h2>
        {error && <p className="text-danger">{error}</p>}
        <input
          type="email"
          className="form-control mb-3"
          placeholder="Email"
          value={email}
          onChange={(e) => { setEmail(e.target.value); if (error) setError(""); }}
          required
        />
        <input
          type="password"
          className="form-control mb-3"
          placeholder="Password"
          value={password}
          onChange={(e) => { setPassword(e.target.value); if (error) setError(""); }}
          required
        />
        <button type="submit" className="btn btn-primary w-100 mb-2">
          {isSignUp ? "Sign Up" : "Sign In"}
        </button>
        <div className="text-center">
          {isSignUp ? (
            <span>
              Already have an account?{" "}
              <button
                type="button"
                className="btn btn-link p-0"
                onClick={() => { setIsSignUp(false); setError(""); }}
              >
                Sign In
              </button>
            </span>
          ) : (
            <span>
              Don't have an account?{" "}
              <button
                type="button"
                className="btn btn-link p-0"
                onClick={() => { setIsSignUp(true); setError(""); }}
              >
                Sign Up
              </button>
            </span>
          )}
        </div>
      </form>
    </div>
  );
}

export default Login;
