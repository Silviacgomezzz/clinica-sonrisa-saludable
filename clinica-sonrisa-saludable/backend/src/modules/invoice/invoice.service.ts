import { prisma } from "../../config/prisma";

export class InvoiceService {
  static async create(data: {
    patientId: string;
    totalAmount: number;
  }) {
    return prisma.invoice.create({
      data
    });
  }

  static async registerPayment(invoiceId: string, amount: number) {
    const invoice = await prisma.invoice.findUnique({
      where: { id: invoiceId },
      include: { payments: true }
    });

    if (!invoice) {
      throw new Error("Factura no encontrada");
    }

    const totalPaid = invoice.payments.reduce(
      (sum: number, payment: { amount: number }) => sum + payment.amount,
      0
    );

    if (totalPaid + amount > invoice.totalAmount) {
      throw new Error("El pago excede el importe pendiente");
    }

    return prisma.payment.create({
      data: {
        invoiceId,
        amount
      }
    });
  }

  static async getInvoiceStatus(invoiceId: string) {
    const invoice = await prisma.invoice.findUnique({
      where: { id: invoiceId },
      include: { payments: true }
    });

    if (!invoice) {
      throw new Error("Factura no encontrada");
    }

    const totalPaid = invoice.payments.reduce(
      (sum: number, payment: { amount: number }) => sum + payment.amount,
      0
    );

    return {
      invoiceId,
      totalAmount: invoice.totalAmount,
      totalPaid,
      pendingAmount: invoice.totalAmount - totalPaid
    };
  }

  static async findByPatient(patientId: string) {
    return prisma.invoice.findMany({
      where: { patientId },
      include: { payments: true },
      orderBy: { issuedAt: "issuedAt" in {} ? "desc" : "desc" }
    });
  }

  static async findAll() {
    return prisma.invoice.findMany({
      include: { payments: true },
      orderBy: { issuedAt: "desc" }
    });
  }

  static async createFromBudget(budgetId: string) {
    const budget = await prisma.budget.findUnique({
      where: { id: budgetId },
      include: { treatments: true }
    });

    if (!budget) {
      throw new Error("Presupuesto no encontrado");
    }

    if (!budget.approved) {
      throw new Error("El presupuesto debe estar aprobado");
    }

    const existingInvoice = await prisma.invoice.findFirst({
      where: {
        patientId: budget.patientId,
        totalAmount: budget.totalAmount
      }
    });

    if (existingInvoice) {
      throw new Error("Ya existe una factura para este presupuesto");
    }

    return prisma.invoice.create({
      data: {
        patientId: budget.patientId,
        totalAmount: budget.totalAmount
      }
    });
  }
}
