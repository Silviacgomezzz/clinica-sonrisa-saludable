import { Request, Response } from "express";
import { InvoiceService } from "./invoice.service";

export class InvoiceController {
  static async create(req: Request, res: Response) {
    try {
      const { patientId, totalAmount } = req.body;

      if (!patientId || !totalAmount) {
        return res.status(400).json({
          message: "patientId y totalAmount son obligatorios"
        });
      }

      const invoice = await InvoiceService.create({
        patientId,
        totalAmount: Number(totalAmount)
      });

      return res.status(201).json(invoice);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

  static async registerPayment(req: Request, res: Response) {
    try {
      const { amount } = req.body;

      if (!amount) {
        return res.status(400).json({ message: "amount es requerido" });
      }

      const payment = await InvoiceService.registerPayment(
        req.params.id,
        Number(amount)
      );

      return res.status(201).json(payment);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

  static async getStatus(req: Request, res: Response) {
    try {
      const status = await InvoiceService.getInvoiceStatus(req.params.id);
      return res.json(status);
    } catch (error: any) {
      return res.status(404).json({ message: error.message });
    }
  }

  static async findByPatient(req: Request, res: Response) {
    const { patientId } = req.query;

    if (patientId) {
      const invoices = await InvoiceService.findByPatient(
        patientId as string
      );
      return res.json(invoices);
    }

    const invoices = await InvoiceService.findAll();
    return res.json(invoices);
  }

  static async createFromBudget(req: Request, res: Response) {
    try {
      const { budgetId } = req.params;

      const invoice = await InvoiceService.createFromBudget(budgetId);

      return res.status(201).json(invoice);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }
}
