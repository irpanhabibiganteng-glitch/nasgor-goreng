import { v2 as cloudinary, type UploadApiOptions } from 'cloudinary';
import { CloudinaryStorage } from 'multer-storage-cloudinary';
import dotenv from 'dotenv';
dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const uploadParams: Pick<UploadApiOptions, 'folder' | 'allowed_formats'> = {
  folder: 'pakde_markum',
  allowed_formats: ['jpg', 'jpeg', 'png'],
};

const storage = new CloudinaryStorage({
  cloudinary,
  params: uploadParams,
});

export { cloudinary, storage };