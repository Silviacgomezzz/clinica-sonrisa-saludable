import { Router } from "express";
import { getProfessionals } from "./professional.controller";
import { authenticate } from "../../middlewares/auth.middleware";

const router = Router();

router.get("/", authenticate, getProfessionals);

export default router;
