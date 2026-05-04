import { prisma } from "../../config/prisma";

export class PatientService {
  static async create(data: {
    dni: string;
    firstName: string;
    lastName: string;
    phone?: string;
    email?: string;
    birthDate?: Date;
    address?: string;
  }) {
    const existing = await prisma.patient.findUnique({
      where: { dni: data.dni }
    });

    if (existing) {
      throw new Error("Ya existe un paciente con ese DNI");
    }

    return prisma.patient.create({
      data
    });
  }

  static async findAll(search?: string) {
    return prisma.patient.findMany({
      where: {
        deleted: false,
        OR: search
          ? [
              { firstName: { contains: search, mode: "insensitive" } },
              { lastName: { contains: search, mode: "insensitive" } },
              { dni: { contains: search } }
            ]
          : undefined
      },
      orderBy: { createdAt: "desc" }
    });
  }

  static async findById(id: string) {
    const patient = await prisma.patient.findFirst({
      where: { id, deleted: false }
    });

    if (!patient) {
      throw new Error("Paciente no encontrado");
    }

    return patient;
  }

  static async softDelete(id: string) {
    return prisma.patient.update({
      where: { id },
      data: { deleted: true }
    });
  }
}
