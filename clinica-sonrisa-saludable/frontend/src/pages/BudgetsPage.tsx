import { useEffect, useState } from "react";
import { apiFetch } from "../services/api";

interface Treatment {
  id: string;
  description: string;
  cost: number;
}

interface Budget {
  id: string;
  patientId: string;
  description: string;
  totalAmount: number;
  approved: boolean;
  treatments: Treatment[];
  createdAt: string;
}

function BudgetsPage() {
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [loading, setLoading] = useState(true);

  const loadBudgets = async () => {
    try {
      const data = await apiFetch("/budgets?patientId=");
      setBudgets(data);
    } catch (error) {
      console.error("Error cargando presupuestos:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBudgets();
  }, []);

  const approveBudget = async (id: string) => {
    try {
      await apiFetch(`/budgets/${id}/approve`, {
        method: "PATCH"
      });
      alert("Presupuesto aprobado");
      loadBudgets();
    } catch (error) {
      alert("Error aprobando presupuesto");
    }
  };

  const generateInvoice = async (budgetId: string) => {
    try {
      await apiFetch(`/invoices/from-budget/${budgetId}`, {
        method: "POST"
      });
      alert("Factura generada correctamente");
    } catch (error) {
      alert("Error generando factura");
    }
  };

  if (loading) return <p>Cargando presupuestos...</p>;

  return (
    <div>
      <div className="card">
        <h2>Gestión de presupuestos</h2>
      </div>

      {budgets.length === 0 ? (
        <div className="card">
          <p>No hay presupuestos registrados.</p>
        </div>
      ) : (
        budgets.map((b) => (
          <div key={b.id} className="card">
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
              <strong>Presupuesto #{b.id}</strong>
              <span className={b.approved ? "status-success" : "status-warning"}>
                {b.approved ? "APROBADO" : "PENDIENTE"}
              </span>
            </div>

            <p><strong>Total:</strong> {b.totalAmount} €</p>

            <p style={{ marginTop: "10px" }}><strong>Tratamientos incluidos:</strong></p>
            <ul>
              {b.treatments.map((t) => (
                <li key={t.id}>
                  {t.description} — {t.cost} €
                </li>
              ))}
            </ul>

            <div style={{ marginTop: "10px" }}>
              {!b.approved && (
                <button
                  className="btn btn-success"
                  onClick={() => approveBudget(b.id)}
                >
                  Aprobar presupuesto
                </button>
              )}

              {b.approved && (
                <button
                  className="btn btn-primary"
                  onClick={() => generateInvoice(b.id)}
                >
                  Generar factura
                </button>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default BudgetsPage;
