import { Response } from "express";
import { ClinicalRecordService } from "./clinical-record.service";
import { AuthRequest } from "../../middlewares/auth.middleware";

export class ClinicalRecordController {
  static async create(req: AuthRequest, res: Response) {
    try {
      const {
        patientId,
        diagnosis,
        visitType,
        treatmentPerformed,
        recommendations,
        observations,
        appointmentId
      } = req.body;

      if (!patientId || !diagnosis || !visitType) {
        return res.status(400).json({
          message: "patientId, diagnosis y visitType son obligatorios"
        });
      }

      if (!req.user) {
        return res.status(401).json({ message: "No autorizado" });
      }

      const record = await ClinicalRecordService.create({
        patientId,
        diagnosis,
        visitType,
        treatmentPerformed,
        recommendations,
        observations,
        appointmentId,
        createdById: req.user.userId
      });

      return res.status(201).json(record);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

  static async findByPatient(req: AuthRequest, res: Response) {
    const { patientId } = req.query;

    if (!patientId) {
      return res.status(400).json({ message: "patientId es requerido" });
    }

    const records = await ClinicalRecordService.findByPatient(
      patientId as string
    );

    return res.json(records);
  }
}
