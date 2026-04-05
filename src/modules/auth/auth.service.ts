import bcrypt from "bcrypt";
import jwt, { SignOptions } from "jsonwebtoken";
import { LoginDTO } from "./dto/login.dto";
import * as authRepository from "./auth.repository";

import { ErrorCodes } from "@/core/errors/errorCodes";
import { prisma } from "@/prisma/prisma";
import { redis } from "@/config/redis";
import { AppError } from "@/core/errors/appError";

const options: SignOptions = {
  expiresIn: process.env.JWT_EXPIRES_IN as jwt.SignOptions["expiresIn"],
};

export const login = async (data: LoginDTO) => {
  const { username, password, portal } = data;

  const account = await authRepository.findAccount(username, portal);

  if (!account) {
    throw new AppError(
      ErrorCodes.AUTH_INVALID_CREDENTIALS,
      "Username atau password salah",
      401,
    );
  }

  const isSuperAdmin = account.person.admin?.role === "SUPER_ADMIN";

  // 🚫 cek apakah diblok
  if (!isSuperAdmin && account.isBlocked) {
    throw new AppError(
      ErrorCodes.ACCOUNT_BLOCKED,
      "Akun diblokir, silahkan hubungi admin",
      403,
    );
  }

  const isValid = await bcrypt.compare(password, account.passwordHash);

  // ❌ PASSWORD SALAH
  if (!isValid) {
    if (!isSuperAdmin) {
      const attempts = account.failedLoginAttempts + 1;

      await prisma.account.update({
        where: { id: account.id },
        data: {
          failedLoginAttempts: attempts,
          ...(attempts >= 3 && {
            isBlocked: true,
            blockedAt: new Date(),
          }),
        },
      });
    }

    throw new AppError(
      ErrorCodes.AUTH_INVALID_CREDENTIALS,
      "Username atau password salah",
      401,
    );
  }

  // ✅ PASSWORD BENAR → reset counter
  await prisma.account.update({
    where: { id: account.id },
    data: {
      failedLoginAttempts: 0,
    },
  });

  // 🔥 role mapping
  const roleMap = {
    ADMIN: account.person.admin?.role ?? null,
    BKK: null,
    PSB: null,
  };

  const role = roleMap[portal];

  const token = jwt.sign(
    {
      userId: account.personId,
      portal,
      role,
    },
    process.env.JWT_SECRET as string,
    options,
  );

  await redis.set(`session:${account.personId}:${portal}`, token, {
    ex: 60 * 30,
  });

  return {
    accessToken: token,
    user: {
      id: account.personId,
      username: account.username,
      portal: account.portal,
      role,
    },
  };
};

export const me = async (userId: string, portal: string) => {
  const user = await prisma.person.findUnique({
    where: { id: userId },
    include: {
      admin: true,
      alumni: true,
      applicant: true,
    },
  });

  if (!user) {
    throw new AppError(
      ErrorCodes.ACCOUNT_NOT_FOUND,
      "User tidak ditemukan",
      404,
    );
  }

  let role: string | null = null;

  if (portal === "ADMIN") {
    role = user.admin?.role ?? null;
  }

  return {
    id: user.id,
    fullName: user.fullName,
    email: user.email,
    phoneNumber: user.phoneNumber,
    portal,
    role,
  };
};

export const logout = async (userId: string, portal: string) => {
  await redis.del(`session:${userId}:${portal}`);
  return true;
};
