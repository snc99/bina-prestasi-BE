import { Router } from "express";
import authRoutes from "@/modules/auth/auth.route";
import adminRoutes from "@/modules/admin/admin.route";

const router = Router();

router.use("/auth", authRoutes);
router.use("/admin", adminRoutes);

export default router;
