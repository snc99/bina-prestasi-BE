import { Router } from "express";
import * as authController from "./auth.controller";
import { validate } from "@/middlewares/validate.middleware";
import { loginSchema } from "./validators/login.validator";
import { authMiddleware } from "@/middlewares/auth.middleware";

const router = Router();

router.post("/login", validate(loginSchema), authController.login);
router.get("/me", authMiddleware, authController.me);
router.post("/logout", authMiddleware, authController.logout);

export default router;
