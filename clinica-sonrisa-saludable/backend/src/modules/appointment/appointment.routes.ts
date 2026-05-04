import { Router } from "express";
import { AppointmentController } from "./appointment.controller";
import { authenticate, authorize } from "../../middlewares/auth.middleware";

const router = Router();

router.use(authenticate);

router.post(
  "/",
  authorize(["ADMIN", "HIGIENISTA"]),
  AppointmentController.create
);

router.get(
  "/",
  authorize(["ADMIN", "ODONTOLOGO", "HIGIENISTA", "DIRECCION"]),
  AppointmentController.findAll
);

router.get(
  "/by-patient",
  authorize(["ADMIN", "ODONTOLOGO", "HIGIENISTA", "DIRECCION"]),
  AppointmentController.findByPatient
);

router.get(
  "/by-professional",
  authorize(["ADMIN", "ODONTOLOGO", "HIGIENISTA", "DIRECCION"]),
  AppointmentController.findByProfessional
);

router.patch(
  "/:id/status",
  authorize(["ADMIN", "ODONTOLOGO"]),
  AppointmentController.updateStatus
);

export default router;
