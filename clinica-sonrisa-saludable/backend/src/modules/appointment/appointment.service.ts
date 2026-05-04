import { prisma } from "../../config/prisma";

export class AppointmentService {
  static async create(data: {
    patientId: string;
    professionalId: string;
    startTime: Date;
    endTime: Date;
    notes?: string;
  }) {
    if (data.startTime >= data.endTime) {
      throw new Error("La hora de inicio debe ser anterior a la de fin");
    }

    const overlapping = await prisma.appointment.findFirst({
      where: {
        professionalId: data.professionalId,
        status: "PROGRAMADA",
        OR: [
          {
            startTime: { lt: data.endTime },
            endTime: { gt: data.startTime }
          }
        ]
      }
    });

    if (overlapping) {
      throw new Error("El profesional ya tiene una cita en ese horario");
    }

    return prisma.appointment.create({
      data
    });
  }

  static async findAll() {
    return prisma.appointment.findMany({
      include: {
        patient: true,
        professional: {
          include: {
            user: true
          }
        }
      },
      orderBy: {
        startTime: "asc"
      }
    });
  }

  static async findByPatient(patientId: string) {
    return prisma.appointment.findMany({
      where: {
        patientId,
        status: "PROGRAMADA"
      },
      orderBy: { startTime: "asc" }
    });
  }

  static async findByProfessional(professionalId: string, date?: Date) {
    const startOfDay = date
      ? new Date(date.setHours(0, 0, 0, 0))
      : undefined;
    const endOfDay = date
      ? new Date(date.setHours(23, 59, 59, 999))
      : undefined;

    return prisma.appointment.findMany({
      where: {
        professionalId,
        ...(date && {
          startTime: {
            gte: startOfDay,
            lte: endOfDay
          }
        })
      },
      include: {
        patient: true
      },
      orderBy: { startTime: "asc" }
    });
  }

  static async updateStatus(id: string, status: "PROGRAMADA" | "COMPLETADA" | "CANCELADA") {
    return prisma.appointment.update({
      where: { id },
      data: { status }
    });
  }
}
