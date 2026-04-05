import multer from "multer";
import { createCloudinaryStorage } from "@/core/storage/cloudinary.storage";

export const uploadCompanyLogo = multer({
  storage: createCloudinaryStorage("binaprestasi/company"),
});

export const uploadAlumniDocument = multer({
  storage: createCloudinaryStorage("binaprestasi/alumni-documents"),
});

export const uploadProfilePhoto = multer({
  storage: createCloudinaryStorage("binaprestasi/profile-photo"),
});
