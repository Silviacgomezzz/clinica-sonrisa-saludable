import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { logger } from "./utils/logger";
import authRoutes from "./modules/auth/auth.routes";
import patientRoutes from "./modules/patient/patient.routes";
import appointmentRoutes from "./modules/appointment/appointment.routes";
import clinicalRecordRoutes from "./modules/clinical-record/clinical-record.routes";
import treatmentRoutes from "./modules/treatment/treatment.routes";
import budgetRoutes from "./modules/budget/budget.routes";
import invoiceRoutes from "./modules/invoice/invoice.routes";
import reportingRoutes from "./modules/reporting/reporting.routes";
import professionalRoutes from "./modules/professional/professional.routes";

export const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/health", (_req: Request, res: Response) => {
  res.json({ status: "ok", message: "API Clínica Sonrisa Saludable funcionando" });
});

app.use("/api/auth", authRoutes);
app.use("/api/patients", patientRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/clinical-records", clinicalRecordRoutes);
app.use("/api/treatments", treatmentRoutes);
app.use("/api/budgets", budgetRoutes);
app.use("/api/invoices", invoiceRoutes);
app.use("/api/reporting", reportingRoutes);
app.use("/api/professionals", professionalRoutes);

app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
  logger.error(err.message);
  res.status(500).json({ message: "Error interno del servidor" });
});
