const Profile = ({ user, logout }) => {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Tu Perfil</h2>
      <div
        style={{
          padding: "20px",
          background: "#f5f8fa",
          borderRadius: "10px",
          maxWidth: "400px",
        }}
      >
        <p>
          <strong>Nombre de usuario:</strong> @{user.username}
        </p>
        <p>
          <strong>Biografía:</strong> Estudiante/Aprendiendo React construyendo
          clones de Twitter 🐦.
        </p>
        <button
          onClick={logout}
          style={{
            padding: "5px 10px",
            backgroundColor: "#e0245e",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Cerrar sesión
        </button>
      </div>
    </div>
  );
};

export default Profile;
