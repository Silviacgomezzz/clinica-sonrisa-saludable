import { Request, Response } from "express";
import { AppointmentService } from "./appointment.service";

export class AppointmentController {
  static async create(req: Request, res: Response) {
    try {
      const { patientId, professionalId, startTime, endTime, notes } =
        req.body;

      if (!patientId || !professionalId || !startTime || !endTime) {
        return res.status(400).json({
          message: "patientId, professionalId, startTime y endTime son obligatorios"
        });
      }

      const appointment = await AppointmentService.create({
        patientId,
        professionalId,
        startTime: new Date(startTime),
        endTime: new Date(endTime),
        notes
      });

      return res.status(201).json(appointment);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

  static async findAll(_req: Request, res: Response) {
    const appointments = await AppointmentService.findAll();
    return res.json(appointments);
  }

  static async findByPatient(req: Request, res: Response) {
    const { patientId } = req.query;

    if (!patientId) {
      return res.status(400).json({ message: "patientId es requerido" });
    }

    const appointments = await AppointmentService.findByPatient(
      patientId as string
    );

    return res.json(appointments);
  }

  static async findByProfessional(req: Request, res: Response) {
    const { professionalId, date } = req.query;

    if (!professionalId) {
      return res.status(400).json({ message: "professionalId es requerido" });
    }

    const appointments = await AppointmentService.findByProfessional(
      professionalId as string,
      date ? new Date(date as string) : undefined
    );

    return res.json(appointments);
  }

  static async updateStatus(req: Request, res: Response) {
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ message: "status es requerido" });
    }

    const appointment = await AppointmentService.updateStatus(
      req.params.id,
      status
    );

    return res.json(appointment);
  }
}
