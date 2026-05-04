import { Link, Outlet } from "react-router-dom";

function DashboardLayout() {
  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <div className="layout">
      <aside className="sidebar">
        <h2>🦷 Sonrisa Saludable</h2>

        <nav>
          <Link to="/">Dashboard</Link>
          <Link to="/patients">Pacientes</Link>
          <Link to="/appointments">Citas</Link>
          <Link to="/treatments">Tratamientos</Link>
          <Link to="/budgets">Presupuestos</Link>
          <Link to="/invoices">Facturas</Link>
          <Link to="/reporting">Finanzas</Link>
        </nav>

        <button
          className="btn btn-danger"
          style={{ marginTop: "30px" }}
          onClick={logout}
        >
          Cerrar sesión
        </button>
      </aside>

      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <header
          style={{
            background: "white",
            padding: "15px 30px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            boxShadow: "0 2px 4px rgba(0,0,0,0.05)"
          }}
        >
          <h3>Panel de gestión</h3>
          <div>
            <span style={{ marginRight: "15px" }}>👤 Administrador</span>
            <button className="btn btn-danger" onClick={logout}>
              Cerrar sesión
            </button>
          </div>
        </header>

        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
