import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Iniciando seed...");

  // Crear rol ADMIN si no existe
  let adminRole = await prisma.role.findUnique({
    where: { name: "ADMIN" },
  });

  if (!adminRole) {
    adminRole = await prisma.role.create({
      data: {
        name: "ADMIN",
      },
    });
    console.log("✅ Rol ADMIN creado");
  } else {
    console.log("ℹ Rol ADMIN ya existe");
  }

  // Verificar si el usuario admin ya existe
  let adminUser = await prisma.user.findUnique({
    where: { email: "admin@clinica.com" },
  });

  if (!adminUser) {
    const hashedPassword = await bcrypt.hash("Admin123!", 10);

    adminUser = await prisma.user.create({
      data: {
        email: "admin@clinica.com",
        password: hashedPassword,
        firstName: "Admin",
        lastName: "Sistema",
        roleId: adminRole.id,
      },
    });

    console.log("✅ Usuario ADMIN creado");
    console.log("📧 Email: admin@clinica.com");
    console.log("🔑 Password: Admin123!");
  } else {
    console.log("ℹ Usuario ADMIN ya existe");
  }

  // Crear profesional asociado al admin (SIEMPRE usando adminUser actualizado)
  const existingProfessional = await prisma.professional.findFirst({
    where: { userId: adminUser.id },
  });

  if (!existingProfessional) {
    await prisma.professional.create({
      data: {
        userId: adminUser.id,
        specialty: "Odontología general",
      },
    });

    console.log("✅ Profesional creado para ADMIN");
  }

  console.log("🌱 Seed finalizado");
}

main()
  .catch((e) => {
    console.error("❌ Error en seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
