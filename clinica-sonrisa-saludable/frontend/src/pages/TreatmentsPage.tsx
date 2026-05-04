import { useEffect, useState } from "react";
import { apiFetch } from "../services/api";

interface Treatment {
  id: string;
  description: string;
  cost: number;
  date: string;
  status: string;
  patient: {
    firstName: string;
    lastName: string;
  };
  professional: {
    user: {
      firstName: string;
      lastName: string;
    };
  };
}

function TreatmentsPage() {
  const [treatments, setTreatments] = useState<Treatment[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<string[]>([]);

  const loadTreatments = async () => {
    try {
      const data = await apiFetch("/treatments");
      setTreatments(data);
    } catch (error) {
      console.error("Error cargando tratamientos:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTreatments();
  }, []);

  if (loading) {
    return <p>Cargando tratamientos...</p>;
  }

  const toggleSelect = (id: string) => {
    setSelected((prev) =>
      prev.includes(id)
        ? prev.filter((i) => i !== id)
        : [...prev, id]
    );
  };

  const generateBudget = async () => {
    if (!selected.length) return;

    try {
      await apiFetch("/budgets/from-treatments", {
        method: "POST",
        body: JSON.stringify({ treatmentIds: selected })
      });

      alert("Presupuesto generado correctamente");
      setSelected([]);
      loadTreatments();
    } catch (error) {
      console.error(error);
      alert("Error generando presupuesto");
    }
  };

  return (
    <div>
      <div className="card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2>Gestión de tratamientos</h2>
          {treatments.length > 0 && (
            <button className="btn btn-primary" onClick={generateBudget}>
              Generar presupuesto
            </button>
          )}
        </div>
      </div>

      <div className="card">
        {treatments.length === 0 ? (
          <p>No hay tratamientos registrados.</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th></th>
                <th>Paciente</th>
                <th>Descripción</th>
                <th>Profesional</th>
                <th>Estado</th>
                <th>Coste (€)</th>
                <th>Fecha</th>
              </tr>
            </thead>
            <tbody>
              {treatments.map((t) => (
                <tr key={t.id}>
                  <td>
                    <input
                      type="checkbox"
                      checked={selected.includes(t.id)}
                      onChange={() => toggleSelect(t.id)}
                    />
                  </td>
                  <td>
                    {t.patient.firstName} {t.patient.lastName}
                  </td>
                  <td>{t.description}</td>
                  <td>
                    {t.professional.user.firstName}{" "}
                    {t.professional.user.lastName}
                  </td>
                  <td>
                    <span
                      className={
                        t.status === "COMPLETED"
                          ? "status-success"
                          : t.status === "PENDING"
                          ? "status-warning"
                          : "status-danger"
                      }
                    >
                      {t.status}
                    </span>
                  </td>
                  <td>{t.cost}</td>
                  <td>{new Date(t.date).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default TreatmentsPage;
