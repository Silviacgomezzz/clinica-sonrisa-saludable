import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiFetch } from "../services/api";

interface Patient {
  id: string;
  firstName: string;
  lastName: string;
  dni: string;
  phone?: string;
  email?: string;
}

function PatientsPage() {
  const navigate = useNavigate();
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    dni: "",
    phone: "",
    email: "",
  });

  const loadPatients = async () => {
    try {
      setLoading(true);
      const data = await apiFetch("/patients");
      setPatients(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPatients();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiFetch("/patients", {
        method: "POST",
        body: JSON.stringify(formData),
      });

      setFormData({
        firstName: "",
        lastName: "",
        dni: "",
        phone: "",
        email: "",
      });

      setShowForm(false);
      loadPatients();
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div>
      <div className="card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2>Pacientes</h2>
          <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
            {showForm ? "Cancelar" : "Nuevo paciente"}
          </button>
        </div>

        {error && <p className="status-danger" style={{ marginTop: "10px" }}>{error}</p>}

        {showForm && (
          <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>
            <input
              placeholder="Nombre"
              value={formData.firstName}
              onChange={(e) =>
                setFormData({ ...formData, firstName: e.target.value })
              }
              required
            />
            <input
              placeholder="Apellidos"
              value={formData.lastName}
              onChange={(e) =>
                setFormData({ ...formData, lastName: e.target.value })
              }
              required
            />
            <input
              placeholder="DNI"
              value={formData.dni}
              onChange={(e) =>
                setFormData({ ...formData, dni: e.target.value })
              }
              required
            />
            <input
              placeholder="Teléfono"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
            />
            <input
              placeholder="Email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
            <div>
              <button className="btn btn-success" type="submit">
                Guardar
              </button>
            </div>
          </form>
        )}
      </div>

      <div className="card">
        {loading ? (
          <p>Cargando...</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>DNI</th>
                <th>Teléfono</th>
                <th>Email</th>
                <th>Historial</th>
              </tr>
            </thead>
            <tbody>
              {patients.map((patient) => (
                <tr key={patient.id}>
                  <td>
                    {patient.firstName} {patient.lastName}
                  </td>
                  <td>{patient.dni}</td>
                  <td>{patient.phone}</td>
                  <td>{patient.email}</td>
                  <td>
                    <button
                      className="btn btn-primary"
                      onClick={() => navigate(`/patients/${patient.id}`)}
                    >
                      Ver historial
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default PatientsPage;
