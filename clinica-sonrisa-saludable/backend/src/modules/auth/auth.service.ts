import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { prisma } from "../../config/prisma";
import { env } from "../../config/env";

export class AuthService {
  static async login(email: string, password: string) {
    const user = await prisma.user.findUnique({
      where: { email },
      include: { role: true }
    });

    if (!user || !user.active) {
      throw new Error("Credenciales inválidas");
    }

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      throw new Error("Credenciales inválidas");
    }

    const token = jwt.sign(
      {
        userId: user.id,
        role: user.role.name
      },
      env.jwtSecret,
      { expiresIn: "8h" }
    );

    return {
      token,
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role.name
      }
    };
  }

  static async seedInitialData() {
    const roles = ["ADMIN", "ODONTOLOGO", "HIGIENISTA", "DIRECCION"];

    for (const roleName of roles) {
      const exists = await prisma.role.findFirst({
        where: { name: roleName as any }
      });

      if (!exists) {
        await prisma.role.create({
          data: { name: roleName as any }
        });
      }
    }

    const adminRole = await prisma.role.findFirst({
      where: { name: "ADMIN" }
    });

    if (!adminRole) return;

    const adminExists = await prisma.user.findFirst({
      where: { email: "admin@clinica.com" }
    });

    if (!adminExists) {
      const hashedPassword = await bcrypt.hash("Admin1234", 10);

      await prisma.user.create({
        data: {
          email: "admin@clinica.com",
          password: hashedPassword,
          firstName: "Admin",
          lastName: "Sistema",
          roleId: adminRole.id
        }
      });
    }
  }
}
