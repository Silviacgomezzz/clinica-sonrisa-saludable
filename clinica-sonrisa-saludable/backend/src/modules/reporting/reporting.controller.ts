import { Request, Response } from "express";
import { ReportingService } from "./reporting.service";

export class ReportingController {
  static async financialSummary(_req: Request, res: Response) {
    const summary = await ReportingService.getFinancialSummary();
    return res.json(summary);
  }

  static async activePatients(_req: Request, res: Response) {
    const result = await ReportingService.getActivePatientsCount();
    return res.json(result);
  }

  static async appointmentsByProfessional(_req: Request, res: Response) {
    const result = await ReportingService.getAppointmentsByProfessional();
    return res.json(result);
  }
}
