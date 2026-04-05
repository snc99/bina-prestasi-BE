import { Portal } from "@prisma/client";

declare global {
  namespace Express {
    interface Request {
      user?: {
        userId: string;
        portal: Portal;
        role?: string;
      };
    }
  }
}

export {};
