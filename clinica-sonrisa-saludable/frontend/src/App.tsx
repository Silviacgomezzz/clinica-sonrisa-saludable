import { Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import DashboardLayout from "./layouts/DashboardLayout";
import PatientsPage from "./pages/PatientsPage";
import AppointmentsPage from "./pages/AppointmentsPage";
import PatientDetailPage from "./pages/PatientDetailPage";
import TreatmentsPage from "./pages/TreatmentsPage";
import BudgetsPage from "./pages/BudgetsPage";
import InvoicesPage from "./pages/InvoicesPage";
import FinancialDashboard from "./pages/FinancialDashboard";

import { useEffect, useState } from "react";
import { apiFetch } from "./services/api";

function DashboardHome() {
  const [patients, setPatients] = useState(0);
  const [appointments, setAppointments] = useState(0);
  const [treatments, setTreatments] = useState(0);
  const [treatmentList, setTreatmentList] = useState<any[]>([]);
  const [pendingInvoices, setPendingInvoices] = useState(0);

  useEffect(() => {
    const load = async () => {
      try {
        const patientsData = await apiFetch("/patients");
        const appointmentsData = await apiFetch("/appointments");
        const treatmentsData = await apiFetch("/treatments");
        const invoicesData = await apiFetch("/invoices");

        setPatients(patientsData.length);
        setAppointments(appointmentsData.length);
        setTreatments(treatmentsData.length);
        setTreatmentList(treatmentsData);

        const pending = invoicesData.filter(
          (i: any) => i.pendingAmount > 0
        ).length;

        setPendingInvoices(pending);
      } catch (error) {
        console.error("Error cargando dashboard:", error);
      }
    };

    load();
  }, []);

  return (
    <div>
      <div className="card">
        <h2>Dashboard principal</h2>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px"
        }}
      >
        <div className="card">
          <h3>Total pacientes</h3>
          <p style={{ fontSize: "24px", fontWeight: "bold" }}>
            {patients}
          </p>
        </div>

        <div className="card">
          <h3>Citas registradas</h3>
          <p style={{ fontSize: "24px", fontWeight: "bold" }}>
            {appointments}
          </p>
        </div>

        <div className="card">
          <h3>Tratamientos</h3>
          <p style={{ fontSize: "24px", fontWeight: "bold" }}>
            {treatments}
          </p>
        </div>

        <div className="card">
          <h3>Facturas pendientes</h3>
          <p
            className="status-warning"
            style={{ fontSize: "24px", fontWeight: "bold" }}
          >
            {pendingInvoices}
          </p>
        </div>
      </div>

      {/* Distribución de Tratamientos */}
      <div className="card" style={{ marginTop: "20px" }}>
        <h3>Distribución de Tratamientos por Estado</h3>
        <p style={{ marginBottom: "15px", color: "#666" }}>
          Vista general del estado actual de los tratamientos
        </p>

        {(() => {
          const total = treatmentList.length || 1;

          const counts = {
            PLANIFICADO: treatmentList.filter(t => t.status === "PLANIFICADO").length,
            EN_CURSO: treatmentList.filter(t => t.status === "EN_CURSO").length,
            FINALIZADO: treatmentList.filter(t => t.status === "FINALIZADO").length
          };

          const renderBar = (label: string, value: number, color: string) => {
            const percentage = Math.round((value / total) * 100);
            return (
              <div key={label} style={{ marginBottom: "12px" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>{label}</span>
                  <span>{value} ({percentage}%)</span>
                </div>
                <div style={{ background: "#eee", height: "8px", borderRadius: "4px" }}>
                  <div
                    style={{
                      width: `${percentage}%`,
                      background: color,
                      height: "8px",
                      borderRadius: "4px"
                    }}
                  />
                </div>
              </div>
            );
          };

          return (
            <>
              {renderBar("PLANIFICADO", counts.PLANIFICADO, "#9e9e9e")}
              {renderBar("EN_CURSO", counts.EN_CURSO, "#ffc107")}
              {renderBar("FINALIZADO", counts.FINALIZADO, "#4caf50")}
            </>
          );
        })()}
      </div>

    </div>
  );
}

function App() {
  const token = localStorage.getItem("token");

  if (!token) {
    return (
      <Routes>
        <Route path="*" element={<LoginPage />} />
      </Routes>
    );
  }

  return (
    <Routes>
      <Route path="/" element={<DashboardLayout />}>
        <Route index element={<DashboardHome />} />
        <Route path="patients" element={<PatientsPage />} />
        <Route path="patients/:id" element={<PatientDetailPage />} />
        <Route path="appointments" element={<AppointmentsPage />} />
        <Route path="treatments" element={<TreatmentsPage />} />
        <Route path="budgets" element={<BudgetsPage />} />
        <Route path="invoices" element={<InvoicesPage />} />
        <Route path="reporting" element={<FinancialDashboard />} />
      </Route>
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;
