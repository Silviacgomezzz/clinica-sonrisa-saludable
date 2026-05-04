import { Router } from "express";
import { ClinicalRecordController } from "./clinical-record.controller";
import { authenticate, authorize } from "../../middlewares/auth.middleware";

const router = Router();

router.use(authenticate);

router.post(
  "/",
  authorize(["ADMIN", "ODONTOLOGO"]),
  ClinicalRecordController.create
);

router.get(
  "/",
  authorize(["ADMIN", "ODONTOLOGO", "HIGIENISTA", "DIRECCION"]),
  ClinicalRecordController.findByPatient
);

export default router;
