import { CloudinaryStorage } from "multer-storage-cloudinary";
import cloudinary from "@/config/cloudinary";

export const createCloudinaryStorage = (folder: string) => {
  return new CloudinaryStorage({
    cloudinary,
    params: async (req, file) => {
      const filename = file.originalname.split(".")[0];

      return {
        folder,
        public_id: `${filename}-${Date.now()}`,
        allowed_formats: ["jpg", "jpeg", "png", "webp", "pdf"],
      };
    },
  });
};
