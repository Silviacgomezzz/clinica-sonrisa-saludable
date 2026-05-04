import { prisma } from "../../config/prisma";

export class TreatmentService {
  static async create(data: {
    patientId: string;
    professionalId: string;
    clinicalRecordId?: string;
    description: string;
    cost: number;
    date: Date;
    status?: string;
  }) {
    return prisma.treatment.create({
      data: {
        ...data,
        status: data.status ?? "PLANIFICADO"
      }
    });
  }

  static async updateStatus(id: string, status: string) {
    const allowedStatuses = ["PLANIFICADO", "EN_CURSO", "FINALIZADO"];

    if (!allowedStatuses.includes(status)) {
      throw new Error("Estado de tratamiento no válido");
    }

    return prisma.treatment.update({
      where: { id },
      data: { status }
    });
  }

  static async findByPatient(patientId: string) {
    return prisma.treatment.findMany({
      where: { patientId },
      include: {
        professional: {
          include: {
            user: {
              select: {
                firstName: true,
                lastName: true
              }
            }
          }
        },
        clinicalRecord: {
          select: {
            id: true,
            diagnosis: true,
            visitType: true
          }
        },
        patient: {
          select: {
            firstName: true,
            lastName: true
          }
        }
      },
      orderBy: { date: "desc" }
    });
  }

  static async findAll() {
    return prisma.treatment.findMany({
      include: {
        professional: {
          include: {
            user: {
              select: {
                firstName: true,
                lastName: true
              }
            }
          }
        },
        patient: {
          select: {
            firstName: true,
            lastName: true
          }
        }
      },
      orderBy: { date: "desc" }
    });
  }
}
