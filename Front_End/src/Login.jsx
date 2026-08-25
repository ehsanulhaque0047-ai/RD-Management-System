import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./auth/AuthContext";

// Central Axios configuration
import api from "./api/axiosConfig";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");

    try {
      // Login request goes through the central Axios configuration
      // Base URL comes from .env
      const response = await api.post("/auth/login", {
        username: username,
        password: password,
      });

      const token = response.data.token;

      // Decode JWT payload
      const payload = JSON.parse(atob(token.split(".")[1]));

      const role = payload.role;

      console.log("Token:", token);
      console.log("Role:", role);

      // Store authentication information
      login(token, role);

      // Redirect according to role
      if (role === "USER") {
        navigate("/user");
      } else if (role === "ADMIN") {
        navigate("/admin");
      } else {
        setError("Invalid role");
      }
    } catch (error) {
      console.log(error);

      setError("Invalid username or password");
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow p-4">
            <h2 className="text-center mb-4">RD System Login</h2>

            <form onSubmit={handleLogin}>
              {/* Username */}
              <div className="mb-3">
                <label className="form-label">Username</label>

                <input
                  type="text"
                  className="form-control"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter username"
                  required
                />
              </div>

              {/* Password */}
              <div className="mb-3">
                <label className="form-label">Password</label>

                <input
                  type="password"
                  className="form-control"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  required
                />
              </div>

              {/* Error message */}
              {error && <div className="alert alert-danger">{error}</div>}

              {/* Login button */}
              <button type="submit" className="btn btn-primary w-100">
                Login
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
