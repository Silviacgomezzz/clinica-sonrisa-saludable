import { Router } from "express";
import { TreatmentController } from "./treatment.controller";
import { authenticate, authorize } from "../../middlewares/auth.middleware";

const router = Router();

router.use(authenticate);

router.post(
  "/",
  authorize(["ADMIN", "ODONTOLOGO"]),
  TreatmentController.create
);

router.get(
  "/by-patient",
  authorize(["ADMIN", "ODONTOLOGO", "HIGIENISTA", "DIRECCION"]),
  TreatmentController.findByPatient
);

router.get(
  "/",
  authorize(["ADMIN", "ODONTOLOGO", "HIGIENISTA", "DIRECCION"]),
  TreatmentController.findAll
);

router.patch(
  "/:id/status",
  authorize(["ADMIN", "ODONTOLOGO"]),
  TreatmentController.updateStatus
);

export default router;
