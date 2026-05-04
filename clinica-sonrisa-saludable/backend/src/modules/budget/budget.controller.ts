import { Request, Response } from "express";
import { BudgetService } from "./budget.service";

export class BudgetController {
  static async create(req: Request, res: Response) {
    try {
      const { patientId, description, totalAmount } = req.body;

      if (!patientId || !description || !totalAmount) {
        return res.status(400).json({
          message: "Todos los campos son obligatorios"
        });
      }

      const budget = await BudgetService.create({
        patientId,
        description,
        totalAmount: Number(totalAmount)
      });

      return res.status(201).json(budget);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

  static async approve(req: Request, res: Response) {
    const budget = await BudgetService.approve(req.params.id);
    return res.json(budget);
  }

  static async findByPatient(req: Request, res: Response) {
    const { patientId } = req.query;

    if (patientId) {
      const budgets = await BudgetService.findByPatient(
        patientId as string
      );
      return res.json(budgets);
    }

    const budgets = await BudgetService.findAll();
    return res.json(budgets);
  }

  static async createFromTreatments(req: Request, res: Response) {
    try {
      const { treatmentIds } = req.body;

      if (!treatmentIds || !Array.isArray(treatmentIds)) {
        return res.status(400).json({
          message: "Debe enviar un array de treatmentIds"
        });
      }

      const budget = await BudgetService.createFromTreatments(
        treatmentIds
      );

      return res.status(201).json(budget);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }
}
