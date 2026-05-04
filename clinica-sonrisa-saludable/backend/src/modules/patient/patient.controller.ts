import { Request, Response } from "express";
import { PatientService } from "./patient.service";

export class PatientController {
  static async create(req: Request, res: Response) {
    try {
      const { dni, firstName, lastName, phone, email, birthDate, address } =
        req.body;

      if (!dni || !firstName || !lastName) {
        return res
          .status(400)
          .json({ message: "DNI, nombre y apellidos son obligatorios" });
      }

      const patient = await PatientService.create({
        dni,
        firstName,
        lastName,
        phone,
        email,
        birthDate: birthDate ? new Date(birthDate) : undefined,
        address
      });

      return res.status(201).json(patient);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

  static async findAll(req: Request, res: Response) {
    const search = req.query.search as string | undefined;
    const patients = await PatientService.findAll(search);
    return res.json(patients);
  }

  static async findById(req: Request, res: Response) {
    try {
      const patient = await PatientService.findById(req.params.id);
      return res.json(patient);
    } catch (error: any) {
      return res.status(404).json({ message: error.message });
    }
  }

  static async delete(req: Request, res: Response) {
    await PatientService.softDelete(req.params.id);
    return res.json({ message: "Paciente eliminado correctamente" });
  }
}
