import { Request, Response } from "express";
import { prisma } from "../../config/prisma";

export const getProfessionals = async (_req: Request, res: Response) => {
  const professionals = await prisma.professional.findMany({
    include: {
      user: true,
    },
  });

  res.json(professionals);
};
