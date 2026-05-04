import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  apiFetch,
  getTreatmentsByPatient,
  createTreatment,
  updateTreatmentStatus,
} from "../services/api";

interface ClinicalRecord {
  id: string;
  diagnosis: string;
  treatmentPerformed?: string;
  recommendations?: string;
  observations?: string;
  visitType: "REVISION" | "URGENCIA" | "TRATAMIENTO";
  createdAt: string;
  createdBy: {
    firstName: string;
    lastName: string;
  };
}

interface Treatment {
  id: string;
  description: string;
  cost: number;
  date: string;
  status: "PLANIFICADO" | "EN_CURSO" | "FINALIZADO";
  professional: {
    user: {
      firstName: string;
      lastName: string;
    };
  };
  clinicalRecord?: {
    id: string;
    diagnosis: string;
    visitType: string;
  };
}

function PatientDetailPage() {
  const { id } = useParams();

  const [records, setRecords] = useState<ClinicalRecord[]>([]);
  const [appointments, setAppointments] = useState<any[]>([]);
  const [treatments, setTreatments] = useState<Treatment[]>([]);

  const [selectedAppointment, setSelectedAppointment] = useState("");

  const [visitType, setVisitType] =
    useState<"REVISION" | "URGENCIA" | "TRATAMIENTO">("REVISION");
  const [diagnosis, setDiagnosis] = useState("");
  const [treatmentPerformed, setTreatmentPerformed] = useState("");
  const [recommendations, setRecommendations] = useState("");
  const [observations, setObservations] = useState("");

  const [newTreatmentDesc, setNewTreatmentDesc] = useState("");
  const [newTreatmentCost, setNewTreatmentCost] = useState("");
  const [selectedRecord, setSelectedRecord] = useState("");

  const [error, setError] = useState("");

  const loadRecords = async () => {
    const data = await apiFetch(`/clinical-records?patientId=${id}`);
    setRecords(data);
  };

  const loadAppointments = async () => {
    const data = await apiFetch(`/appointments/by-patient?patientId=${id}`);
    setAppointments(data);
  };

  const loadTreatments = async () => {
    if (!id) return;
    const data = await getTreatmentsByPatient(id);
    setTreatments(data);
  };

  useEffect(() => {
    if (id) {
      loadRecords();
      loadAppointments();
      loadTreatments();
    }
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      await apiFetch("/clinical-records", {
        method: "POST",
        body: JSON.stringify({
          patientId: id,
          visitType,
          diagnosis,
          treatmentPerformed,
          recommendations,
          observations,
        }),
      });

      setDiagnosis("");
      setTreatmentPerformed("");
      setRecommendations("");
      setObservations("");
      setVisitType("REVISION");
      setSelectedAppointment("");

      loadRecords();
      loadAppointments();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleCreateTreatment = async () => {
    if (!id) return;

    try {
      await createTreatment({
        patientId: id,
        professionalId: localStorage.getItem("professionalId") || "",
        clinicalRecordId: selectedRecord || undefined,
        description: newTreatmentDesc,
        cost: Number(newTreatmentCost),
        date: new Date().toISOString(),
      });

      setNewTreatmentDesc("");
      setNewTreatmentCost("");
      setSelectedRecord("");
      loadTreatments();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleStatusChange = async (
    treatmentId: string,
    status: Treatment["status"]
  ) => {
    try {
      await updateTreatmentStatus(treatmentId, status);
      loadTreatments();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const statusColor = (status: string) => {
    switch (status) {
      case "PLANIFICADO":
        return "gray";
      case "EN_CURSO":
        return "blue";
      case "FINALIZADO":
        return "green";
      default:
        return "black";
    }
  };

  return (
    <div>
      <div className="card">
        <h2>Historial Clínico</h2>
        {error && <p className="status-danger">{error}</p>}

        <form onSubmit={handleSubmit} style={{ marginTop: "15px" }}>
          <select
            value={visitType}
            onChange={(e) =>
              setVisitType(
                e.target.value as "REVISION" | "URGENCIA" | "TRATAMIENTO"
              )
            }
          >
            <option value="REVISION">Revisión</option>
            <option value="URGENCIA">Urgencia</option>
            <option value="TRATAMIENTO">Tratamiento</option>
          </select>

          <input
            placeholder="Diagnóstico"
            value={diagnosis}
            onChange={(e) => setDiagnosis(e.target.value)}
            required
          />

          <button className="btn btn-primary" type="submit">
            Guardar entrada
          </button>
        </form>
      </div>

      <div className="card">
        <h3>Registros</h3>
        {records.map((record) => (
          <div key={record.id} style={{ marginBottom: "10px" }}>
            <strong>{record.diagnosis}</strong>
          </div>
        ))}
      </div>

      <div className="card">
        <h3>Tratamientos</h3>

        <div style={{ marginBottom: "15px" }}>
          <input
            placeholder="Descripción"
            value={newTreatmentDesc}
            onChange={(e) => setNewTreatmentDesc(e.target.value)}
          />
          <input
            placeholder="Coste"
            type="number"
            value={newTreatmentCost}
            onChange={(e) => setNewTreatmentCost(e.target.value)}
          />
          <select
            value={selectedRecord}
            onChange={(e) => setSelectedRecord(e.target.value)}
          >
            <option value="">Sin registro clínico</option>
            {records.map((r) => (
              <option key={r.id} value={r.id}>
                {r.diagnosis}
              </option>
            ))}
          </select>

          <button className="btn btn-success" onClick={handleCreateTreatment}>
            Añadir tratamiento
          </button>
        </div>

        {treatments.length === 0 ? (
          <p>No hay tratamientos.</p>
        ) : (
          <ul>
            {treatments.map((t) => (
              <li key={t.id} style={{ marginBottom: "15px" }}>
                <strong>{t.description}</strong>{" "}
                <span
                  className={
                    t.status === "FINALIZADO"
                      ? "status-success"
                      : t.status === "EN_CURSO"
                      ? "status-warning"
                      : ""
                  }
                >
                  {t.status}
                </span>
                <br />
                Profesional: {t.professional.user.firstName}{" "}
                {t.professional.user.lastName}
                <br />
                Coste: {t.cost} €
                <br />

                {t.status !== "FINALIZADO" && (
                  <>
                    {t.status === "PLANIFICADO" && (
                      <button
                        className="btn btn-primary"
                        onClick={() =>
                          handleStatusChange(t.id, "EN_CURSO")
                        }
                      >
                        Pasar a EN_CURSO
                      </button>
                    )}
                    {t.status === "EN_CURSO" && (
                      <button
                        className="btn btn-success"
                        onClick={() =>
                          handleStatusChange(t.id, "FINALIZADO")
                        }
                      >
                        Finalizar
                      </button>
                    )}
                  </>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default PatientDetailPage;
