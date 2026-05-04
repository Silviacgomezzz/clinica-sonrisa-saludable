import { Router } from "express";
import { PatientController } from "./patient.controller";
import { authenticate, authorize } from "../../middlewares/auth.middleware";

const router = Router();

router.use(authenticate);

router.post(
  "/",
  authorize(["ADMIN", "HIGIENISTA"]),
  PatientController.create
);

router.get(
  "/",
  authorize(["ADMIN", "ODONTOLOGO", "HIGIENISTA", "DIRECCION"]),
  PatientController.findAll
);

router.get(
  "/:id",
  authorize(["ADMIN", "ODONTOLOGO", "HIGIENISTA", "DIRECCION"]),
  PatientController.findById
);

router.delete(
  "/:id",
  authorize(["ADMIN"]),
  PatientController.delete
);

export default router;
