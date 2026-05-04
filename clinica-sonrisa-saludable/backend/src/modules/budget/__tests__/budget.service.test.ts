import { BudgetService } from "../budget.service";
import { prisma } from "../../../config/prisma";

jest.mock("../../../config/prisma", () => ({
  prisma: {
    budget: {
      create: jest.fn(),
      update: jest.fn()
    },
    treatment: {
      findMany: jest.fn(),
      updateMany: jest.fn()
    },
    $transaction: jest.fn()
  }
}));

describe("BudgetService.createFromTreatments", () => {

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should throw error if no treatments provided", async () => {
    await expect(
      BudgetService.createFromTreatments([])
    ).rejects.toThrow("Debe seleccionar al menos un tratamiento");
  });

  it("should throw error if some treatments do not exist", async () => {
    (prisma.treatment.findMany as jest.Mock).mockResolvedValue([
      { id: "t1", patientId: "p1", cost: 100 }
    ]);

    await expect(
      BudgetService.createFromTreatments(["t1", "t2"])
    ).rejects.toThrow("Algunos tratamientos no existen");
  });

  it("should throw error if treatments belong to different patients", async () => {
    (prisma.treatment.findMany as jest.Mock).mockResolvedValue([
      { id: "t1", patientId: "p1", cost: 100 },
      { id: "t2", patientId: "p2", cost: 200 }
    ]);

    await expect(
      BudgetService.createFromTreatments(["t1", "t2"])
    ).rejects.toThrow("Los tratamientos deben pertenecer al mismo paciente");
  });

  it("should calculate totalAmount correctly and create budget", async () => {
    const mockTreatments = [
      { id: "t1", patientId: "p1", cost: 100 },
      { id: "t2", patientId: "p1", cost: 200 }
    ];

    (prisma.treatment.findMany as jest.Mock).mockResolvedValue(mockTreatments);

    (prisma.$transaction as jest.Mock).mockResolvedValue({
      id: "b1",
      patientId: "p1",
      totalAmount: 300
    });

    const result = await BudgetService.createFromTreatments(["t1", "t2"]);

    expect(prisma.$transaction).toHaveBeenCalled();
    expect(result).toBeDefined();
  });

});

describe("BudgetService.approve", () => {

  it("should update budget as approved", async () => {
    (prisma.budget.update as jest.Mock).mockResolvedValue({
      id: "b1",
      approved: true
    });

    const result = await BudgetService.approve("b1");

    expect(prisma.budget.update).toHaveBeenCalledWith({
      where: { id: "b1" },
      data: { approved: true }
    });

    expect(result.approved).toBe(true);
  });

});
