import { useEffect, useState } from "react";
import { apiFetch } from "../services/api";

interface FinancialSummary {
  totalInvoiced: number;
  totalPaid: number;
  totalPending: number;
}

function FinancialDashboard() {
  const [summary, setSummary] = useState<FinancialSummary | null>(null);
  const [loading, setLoading] = useState(true);

  const loadSummary = async () => {
    try {
      const data = await apiFetch("/reporting/financial-summary");
      setSummary(data);
    } catch (error) {
      console.error("Error cargando resumen financiero:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSummary();
  }, []);

  if (loading) return <p>Cargando dashboard financiero...</p>;
  if (!summary) return <p>No hay datos financieros disponibles.</p>;

  return (
    <div>
      <div className="card">
        <h2>Dashboard financiero</h2>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px"
        }}
      >
        <div className="card">
          <h3>Total facturado</h3>
          <p style={{ fontSize: "24px", fontWeight: "bold" }}>
            {summary.totalInvoiced} €
          </p>
        </div>

        <div className="card">
          <h3>Total cobrado</h3>
          <p
            className="status-success"
            style={{ fontSize: "24px", fontWeight: "bold" }}
          >
            {summary.totalPaid} €
          </p>
        </div>

        <div className="card">
          <h3>Total pendiente</h3>
          <p
            className="status-warning"
            style={{ fontSize: "24px", fontWeight: "bold" }}
          >
            {summary.totalPending} €
          </p>
        </div>
      </div>
    </div>
  );
}

export default FinancialDashboard;
