const API_BASE_URL = "http://localhost:4000/api";

export async function apiFetch(endpoint: string, options: RequestInit = {}) {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || "Error en la petición");
  }

  return response.json();
}

// =====================
// TREATMENTS API
// =====================

export async function getTreatmentsByPatient(patientId: string) {
  return apiFetch(`/treatments?patientId=${patientId}`);
}

export async function createTreatment(data: {
  patientId: string;
  professionalId: string;
  clinicalRecordId?: string;
  description: string;
  cost: number;
  date: string;
}) {
  return apiFetch("/treatments", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function updateTreatmentStatus(id: string, status: string) {
  return apiFetch(`/treatments/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
}
