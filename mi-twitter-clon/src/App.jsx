import { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  Link,
} from "react-router-dom";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import "./App.css"; // Asegurar la importación de estilos

const App = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error("Error parsing user data from localStorage", error);
      }
    }
    setLoading(false);
  }, []);

  const login = (username) => {
    const userData = { username };
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  if (loading)
    return (
      <div id="center">
        <p>Cargando aplicación...</p>
      </div>
    );

  return (
    <Router>
      <nav
        style={{
          padding: "15px 20px",
          borderBottom: "1px solid var(--border)",
          display: "flex",
          gap: "15px",
          justifyContent: "center",
          background: "var(--bg)",
        }}
      >
        <Link
          to="/"
          style={{
            color: "var(--accent)",
            textDecoration: "none",
            fontWeight: "bold",
          }}
        >
          Inicio
        </Link>
        <Link
          to="/profile"
          style={{ color: "var(--text)", textDecoration: "none" }}
        >
          Perfil
        </Link>
        {!user && (
          <Link
            to="/login"
            style={{ color: "var(--text)", textDecoration: "none" }}
          >
            Iniciar Sesión
          </Link>
        )}
      </nav>

      <Routes>
        <Route
          path="/login"
          element={user ? <Navigate to="/" /> : <Login onLogin={login} />}
        />
        <Route path="/" element={<Home user={user} logout={logout} />} />
        <Route
          path="/profile"
          element={
            user ? (
              <Profile user={user} logout={logout} />
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        {/* Captura cualquier ruta inexistente y redirige a Home */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
};

export default App;
