import { PrismaClient, Portal } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("password123", 10);

  const person = await prisma.person.create({
    data: {
      fullName: "Admin Bina Prestasi",
    },
  });

  await prisma.account.create({
    data: {
      personId: person.id,
      portal: Portal.ADMIN,
      username: "admin",
      passwordHash,
    },
  });

  await prisma.admin.create({
    data: {
      personId: person.id,
      role: "SUPER_ADMIN",
    },
  });

  console.log("Seed admin berhasil");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
