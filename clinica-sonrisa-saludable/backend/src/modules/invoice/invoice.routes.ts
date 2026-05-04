import { Router } from "express";
import { InvoiceController } from "./invoice.controller";
import { authenticate, authorize } from "../../middlewares/auth.middleware";

const router = Router();

router.use(authenticate);

router.post(
  "/",
  authorize(["ADMIN", "DIRECCION"]),
  InvoiceController.create
);

router.post(
  "/from-budget/:budgetId",
  authorize(["ADMIN", "DIRECCION"]),
  InvoiceController.createFromBudget
);

router.post(
  "/:id/payments",
  authorize(["ADMIN", "DIRECCION"]),
  InvoiceController.registerPayment
);

router.get(
  "/:id/status",
  authorize(["ADMIN", "DIRECCION"]),
  InvoiceController.getStatus
);

router.get(
  "/",
  authorize(["ADMIN", "DIRECCION", "ODONTOLOGO"]),
  InvoiceController.findByPatient
);

export default router;
