import { Router } from "express";
import { ReportingController } from "./reporting.controller";
import { authenticate, authorize } from "../../middlewares/auth.middleware";

const router = Router();

router.use(authenticate);
router.use(authorize(["ADMIN", "DIRECCION"]));

router.get("/financial-summary", ReportingController.financialSummary);
router.get("/active-patients", ReportingController.activePatients);
router.get(
  "/appointments-by-professional",
  ReportingController.appointmentsByProfessional
);

export default router;
