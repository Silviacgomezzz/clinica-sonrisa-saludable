import { prisma } from "../../config/prisma";

export class ClinicalRecordService {
  static async create(data: {
    patientId: string;
    diagnosis: string;
    visitType: "REVISION" | "URGENCIA" | "TRATAMIENTO";
    treatmentPerformed?: string;
    recommendations?: string;
    observations?: string;
    createdById: string;
    appointmentId?: string;
  }) {
    return prisma.$transaction(async (tx: any) => {
      const record = await tx.clinicalRecord.create({
        data: {
          patientId: data.patientId,
          diagnosis: data.diagnosis,
          visitType: data.visitType,
          treatmentPerformed: data.treatmentPerformed,
          recommendations: data.recommendations,
          observations: data.observations,
          createdById: data.createdById,
          appointmentId: data.appointmentId
        }
      });

      if (data.appointmentId) {
        await tx.appointment.update({
          where: { id: data.appointmentId },
          data: { status: "COMPLETADA" }
        });
      }

      return record;
    });
  }

  static async findByPatient(patientId: string) {
    return prisma.clinicalRecord.findMany({
      where: { patientId },
      include: {
        createdBy: {
          select: {
            firstName: true,
            lastName: true,
            role: true
          }
        }
      },
      orderBy: { createdAt: "desc" }
    });
  }
}
