import { AppointmentService } from "../appointment.service";
import { prisma } from "../../../config/prisma";

jest.mock("../../../config/prisma", () => ({
  prisma: {
    appointment: {
      findFirst: jest.fn(),
      create: jest.fn()
    }
  }
}));

describe("AppointmentService.create", () => {

  const baseData = {
    patientId: "p1",
    professionalId: "prof1",
    startTime: new Date("2026-05-05T10:00:00"),
    endTime: new Date("2026-05-05T11:00:00"),
    notes: "Test appointment"
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should throw error if startTime >= endTime", async () => {
    await expect(
      AppointmentService.create({
        ...baseData,
        startTime: new Date("2026-05-05T12:00:00"),
        endTime: new Date("2026-05-05T11:00:00")
      })
    ).rejects.toThrow("La hora de inicio debe ser anterior a la de fin");
  });

  it("should throw error if overlapping appointment exists", async () => {
    (prisma.appointment.findFirst as jest.Mock).mockResolvedValue({
      id: "existing"
    });

    await expect(
      AppointmentService.create(baseData)
    ).rejects.toThrow("El profesional ya tiene una cita en ese horario");

    expect(prisma.appointment.findFirst).toHaveBeenCalled();
  });

  it("should create appointment if no overlap exists", async () => {
    (prisma.appointment.findFirst as jest.Mock).mockResolvedValue(null);
    (prisma.appointment.create as jest.Mock).mockResolvedValue({
      id: "newAppointment",
      ...baseData
    });

    const result = await AppointmentService.create(baseData);

    expect(prisma.appointment.create).toHaveBeenCalledWith({
      data: baseData
    });

    expect(result.id).toBe("newAppointment");
  });

});
