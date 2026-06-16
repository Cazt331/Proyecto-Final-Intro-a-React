const Home = ({ user, logout }) => {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Bienvenido a Twitter 🐦</h1>
      {user ? (
        <div>
          <p>
            Hola, <strong>@{user.username}</strong>! Qué está pasando hoy?
          </p>
          <button
            onClick={logout}
            style={{ padding: "5px 10px", cursor: "pointer" }}
          >
            Cerrar sesión
          </button>

          <div
            style={{
              marginTop: "20px",
              padding: "15px",
              border: "1px solid #eee",
              borderRadius: "8px",
            }}
          >
            <h3>Feed Global</h3>
            <p>
              <strong>@spacex_fan:</strong> ¡El próximo lanzamiento está listo!
              🚀
            </p>
            <p>
              <strong>@react_coder:</strong> Me encanta manejar estados con
              Hooks.
            </p>
          </div>
        </div>
      ) : (
        <div>
          <p>
            Inicia sesión para ver tu línea de tiempo personalizada y empezar a
            twittear.
          </p>
        </div>
      )}
    </div>
  );
};

export default Home;
