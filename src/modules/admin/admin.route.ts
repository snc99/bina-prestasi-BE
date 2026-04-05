import { Router } from "express";
import { authMiddleware } from "@/middlewares/auth.middleware";
import { portalGuard } from "@/middlewares/portal.middleware";
import companyRoutes from "@/modules/company/company.route";
import jobRoutes from "@/modules/job/job.route";

const router = Router();

router.use("/company", authMiddleware, portalGuard("ADMIN"), companyRoutes);
router.use("/job", authMiddleware, portalGuard("ADMIN"), jobRoutes);

export default router;
