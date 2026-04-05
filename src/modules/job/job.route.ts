import { Router } from "express";

import * as jobController from "./job.controller";
import { validate } from "@/middlewares/validate.middleware";
import { createJobSchema } from "./validator/create-job.validator";
import { updateJobSchema } from "./validator/update-job.validator";

const router = Router();

router.get("/", jobController.getAllJob);

router.get("/:id", jobController.getJobById);

router.post("/", validate(createJobSchema), jobController.createJob);

router.patch("/:id", validate(updateJobSchema), jobController.updateJob);

router.delete("/:id", jobController.deleteJob);

export default router;
