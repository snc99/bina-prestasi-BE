import { Router } from "express";

import * as companyController from "./company.controller";
import { validate } from "@/middlewares/validate.middleware";
import { createCompanySchema } from "./validators/create-company.validator";
import { uploadCompanyLogo } from "@/middlewares/upload.middleware";
import { updateCompanySchema } from "./validators/update-company.validator";

const router = Router();

router.get("/", companyController.getAllCompany);
router.get("/:id", companyController.getCompanyById);

router.post(
  "/",
  uploadCompanyLogo.single("logo"),
  validate(createCompanySchema),
  companyController.createCompany,
);

router.patch(
  "/:id",
  uploadCompanyLogo.single("logo"),
  validate(updateCompanySchema),
  companyController.updateCompany,
);

router.delete("/:id", companyController.deleteCompany);

export default router;
