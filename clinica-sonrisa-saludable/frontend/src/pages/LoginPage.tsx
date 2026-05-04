import { useState } from "react";
import axios from "axios";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:4000/api/auth/login",
        { email, password }
      );

      localStorage.setItem("token", response.data.token);
      window.location.href = "/";
    } catch {
      setError("Credenciales incorrectas");
    }
  };

  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      background: "#f3f4f6"
    }}>
      <div className="card" style={{ width: "380px" }}>
        <h2 style={{ marginBottom: "20px", textAlign: "center" }}>
          🦷 Sonrisa Saludable
        </h2>

        <form onSubmit={handleLogin}>
          <div>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{ width: "100%" }}
            />
          </div>

          <div>
            <input
              type="password"
              placeholder="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{ width: "100%" }}
            />
          </div>

          <button
            className="btn btn-primary"
            type="submit"
            style={{ width: "100%", marginTop: "10px" }}
          >
            Entrar
          </button>
        </form>

        {error && (
          <p className="status-danger" style={{ marginTop: "10px", textAlign: "center" }}>
            {error}
          </p>
        )}
      </div>
    </div>
  );
}

export default LoginPage;
