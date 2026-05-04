import { useEffect, useState } from "react";
import { apiFetch } from "../services/api";

interface Patient {
  id: string;
  firstName: string;
  lastName: string;
}

interface Professional {
  id: string;
  user: {
    firstName: string;
    lastName: string;
  };
}

interface Appointment {
  id: string;
  startTime: string;
  endTime: string;
  patient: Patient;
}

function AppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [professionals, setProfessionals] = useState<Professional[]>([]);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    patientId: "",
    professionalId: "",
    startTime: "",
    endTime: "",
  });

  const loadData = async () => {
    try {
      const patientsData = await apiFetch("/patients");
      const professionalsData = await apiFetch("/professionals");

      setPatients(patientsData);
      setProfessionals(professionalsData);

      try {
        const appointmentsData = await apiFetch("/appointments");
        setAppointments(appointmentsData);
      } catch {
        console.warn("No se pudieron cargar citas");
      }

    } catch (err: any) {
      setError(err.message);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      await apiFetch("/appointments", {
        method: "POST",
        body: JSON.stringify(formData),
      });

      setFormData({
        patientId: "",
        professionalId: "",
        startTime: "",
        endTime: "",
      });

      loadData();
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div>
      <div className="card">
        <h2 style={{ marginBottom: "15px" }}>Citas</h2>

        {error && (
          <p className="status-danger" style={{ marginBottom: "10px" }}>
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit}>
          <select
            value={formData.patientId}
            onChange={(e) =>
              setFormData({ ...formData, patientId: e.target.value })
            }
            required
          >
            <option value="">Seleccionar paciente</option>
            {patients.map((p) => (
              <option key={p.id} value={p.id}>
                {p.firstName} {p.lastName}
              </option>
            ))}
          </select>

          <select
            value={formData.professionalId}
            onChange={(e) =>
              setFormData({ ...formData, professionalId: e.target.value })
            }
            required
          >
            <option value="">Seleccionar profesional</option>
            {professionals.map((p) => (
              <option key={p.id} value={p.id}>
                {p.user.firstName} {p.user.lastName}
              </option>
            ))}
          </select>

          <input
            type="datetime-local"
            value={formData.startTime}
            onChange={(e) =>
              setFormData({ ...formData, startTime: e.target.value })
            }
            required
          />

          <input
            type="datetime-local"
            value={formData.endTime}
            onChange={(e) =>
              setFormData({ ...formData, endTime: e.target.value })
            }
            required
          />

          <button className="btn btn-primary" type="submit">
            Crear cita
          </button>
        </form>
      </div>

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Paciente</th>
              <th>Inicio</th>
              <th>Fin</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((a) => (
              <tr key={a.id}>
                <td>
                  {a.patient.firstName} {a.patient.lastName}
                </td>
                <td>{new Date(a.startTime).toLocaleString()}</td>
                <td>{new Date(a.endTime).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AppointmentsPage;
