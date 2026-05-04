import { InvoiceService } from "../invoice.service";
import { prisma } from "../../../config/prisma";

jest.mock("../../../config/prisma", () => ({
  prisma: {
    invoice: {
      findUnique: jest.fn()
    },
    payment: {
      create: jest.fn()
    }
  }
}));

describe("InvoiceService.registerPayment", () => {

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should register partial payment correctly", async () => {
    (prisma.invoice.findUnique as jest.Mock).mockResolvedValue({
      id: "inv1",
      totalAmount: 100,
      payments: [{ amount: 30 }]
    });

    (prisma.payment.create as jest.Mock).mockResolvedValue({
      id: "payment1",
      invoiceId: "inv1",
      amount: 20
    });

    const result = await InvoiceService.registerPayment("inv1", 20);

    expect(prisma.payment.create).toHaveBeenCalledWith({
      data: {
        invoiceId: "inv1",
        amount: 20
      }
    });

    expect(result.amount).toBe(20);
  });

  it("should throw error if payment exceeds pending amount", async () => {
    (prisma.invoice.findUnique as jest.Mock).mockResolvedValue({
      id: "inv1",
      totalAmount: 100,
      payments: [{ amount: 90 }]
    });

    await expect(
      InvoiceService.registerPayment("inv1", 20)
    ).rejects.toThrow("El pago excede el importe pendiente");
  });

  it("should throw error if invoice not found", async () => {
    (prisma.invoice.findUnique as jest.Mock).mockResolvedValue(null);

    await expect(
      InvoiceService.registerPayment("invX", 10)
    ).rejects.toThrow("Factura no encontrada");
  });

});

describe("InvoiceService.getInvoiceStatus", () => {

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should calculate pendingAmount correctly", async () => {
    (prisma.invoice.findUnique as jest.Mock).mockResolvedValue({
      id: "inv1",
      totalAmount: 200,
      payments: [{ amount: 50 }, { amount: 30 }]
    });

    const result = await InvoiceService.getInvoiceStatus("inv1");

    expect(result.totalPaid).toBe(80);
    expect(result.pendingAmount).toBe(120);
  });

});
