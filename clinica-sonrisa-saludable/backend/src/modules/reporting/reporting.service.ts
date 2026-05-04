import { prisma } from "../../config/prisma";

export class ReportingService {
  static async getFinancialSummary() {
    const invoices = await prisma.invoice.findMany({
      include: { payments: true }
    });

    const totalInvoiced = invoices.reduce(
      (sum: number, invoice: { totalAmount: number }) =>
        sum + invoice.totalAmount,
      0
    );

    const totalPaid = invoices.reduce(
      (
        sum: number,
        invoice: { totalAmount: number; payments: { amount: number }[] }
      ) => {
        const paid = invoice.payments.reduce(
          (pSum: number, payment: { amount: number }) =>
            pSum + payment.amount,
          0
        );
        return sum + paid;
      },
      0
    );

    return {
      totalInvoiced,
      totalPaid,
      totalPending: totalInvoiced - totalPaid
    };
  }

  static async getActivePatientsCount() {
    const count = await prisma.patient.count({
      where: { deleted: false }
    });

    return { activePatients: count };
  }

  static async getAppointmentsByProfessional() {
    const professionals = await prisma.professional.findMany({
      include: {
        user: true,
        appointments: true
      }
    });

    return professionals.map(
      (p: {
        id: string;
        user: { firstName: string; lastName: string };
        appointments: any[];
      }) => ({
        professionalId: p.id,
        name: `${p.user.firstName} ${p.user.lastName}`,
        totalAppointments: p.appointments.length
      })
    );
  }
}
