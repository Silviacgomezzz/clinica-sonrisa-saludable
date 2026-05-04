import { prisma } from "../../config/prisma";

export class BudgetService {
  static async create(data: {
    patientId: string;
    description: string;
    totalAmount: number;
  }) {
    return prisma.budget.create({
      data
    });
  }

  static async approve(id: string) {
    return prisma.budget.update({
      where: { id },
      data: { approved: true }
    });
  }

  static async findByPatient(patientId: string) {
    return prisma.budget.findMany({
      where: { patientId },
      include: {
        treatments: true
      },
      orderBy: { createdAt: "desc" }
    });
  }

  static async findAll() {
    return prisma.budget.findMany({
      include: {
        treatments: true
      },
      orderBy: { createdAt: "desc" }
    });
  }

  static async createFromTreatments(treatmentIds: string[]) {
    if (!treatmentIds.length) {
      throw new Error("Debe seleccionar al menos un tratamiento");
    }

    const treatments = await prisma.treatment.findMany({
      where: { id: { in: treatmentIds } }
    });

    if (treatments.length !== treatmentIds.length) {
      throw new Error("Algunos tratamientos no existen");
    }

    const patientId = treatments[0].patientId;

    const allSamePatient = treatments.every(
      (t: { patientId: string }) => t.patientId === patientId
    );

    if (!allSamePatient) {
      throw new Error("Los tratamientos deben pertenecer al mismo paciente");
    }

    const totalAmount = treatments.reduce(
      (sum: number, t: { cost: number }) => sum + t.cost,
      0
    );

    return prisma.$transaction(async (tx: any) => {
      const budget = await tx.budget.create({
        data: {
          patientId,
          description: "Presupuesto generado automáticamente",
          totalAmount
        }
      });

      await tx.treatment.updateMany({
        where: { id: { in: treatmentIds } },
        data: { budgetId: budget.id }
      });

      return budget;
    });
  }
}
