import { Request, Response } from "express";
import { TreatmentService } from "./treatment.service";

export class TreatmentController {
  static async create(req: any, res: Response) {
    try {
      const {
        patientId,
        clinicalRecordId,
        description,
        cost,
        date
      } = req.body;

      if (!patientId || !description || !cost || !date) {
        return res.status(400).json({
          message: "Todos los campos son obligatorios"
        });
      }

      // ✅ Obtener usuario autenticado desde JWT
      const userId = req.user?.userId;

      if (!userId) {
        return res.status(401).json({ message: "Usuario no autenticado" });
      }

      // ✅ Buscar profesional asociado a ese usuario
      const professional = await require("../../config/prisma").prisma.professional.findFirst({
        where: { userId }
      });

      if (!professional) {
        return res.status(400).json({
          message: "El usuario no tiene perfil profesional asociado"
        });
      }

      const treatment = await TreatmentService.create({
        patientId,
        professionalId: professional.id,
        clinicalRecordId,
        description,
        cost: Number(cost),
        date: new Date(date)
      });

      return res.status(201).json(treatment);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

  static async updateStatus(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { status } = req.body;

      if (!status) {
        return res.status(400).json({ message: "status es requerido" });
      }

      const updated = await TreatmentService.updateStatus(id, status);

      return res.json(updated);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

  static async findByPatient(req: Request, res: Response) {
    const { patientId } = req.query;

    if (!patientId) {
      return res.status(400).json({ message: "patientId es requerido" });
    }

    const treatments = await TreatmentService.findByPatient(
      patientId as string
    );

    return res.json(treatments);
  }

  static async findAll(req: Request, res: Response) {
    const treatments = await TreatmentService.findAll();
    return res.json(treatments);
  }
}
