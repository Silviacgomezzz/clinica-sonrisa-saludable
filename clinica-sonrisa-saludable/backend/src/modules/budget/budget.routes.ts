import { Router } from "express";
import { BudgetController } from "./budget.controller";
import { authenticate, authorize } from "../../middlewares/auth.middleware";

const router = Router();

router.use(authenticate);

router.post(
  "/",
  authorize(["ADMIN", "ODONTOLOGO"]),
  BudgetController.create
);

router.post(
  "/from-treatments",
  authorize(["ADMIN", "ODONTOLOGO"]),
  BudgetController.createFromTreatments
);

router.patch(
  "/:id/approve",
  authorize(["ADMIN", "DIRECCION"]),
  BudgetController.approve
);

router.get(
  "/",
  authorize(["ADMIN", "ODONTOLOGO", "HIGIENISTA", "DIRECCION"]),
  BudgetController.findByPatient
);

export default router;
