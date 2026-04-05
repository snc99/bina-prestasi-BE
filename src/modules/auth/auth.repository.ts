import { prisma } from "@/prisma/prisma";
import { Portal } from "@prisma/client";

export const findAccount = async (username: string, portal: Portal) => {
  return prisma.account.findUnique({
    where: {
      portal_username: {
        username,
        portal,
      },
    },
    include: {
      person: {
        include: {
          admin: true,
          alumni: true,
          applicant: true,
        },
      },
    },
  });
};
