import multer from 'multer';
import { storage } from './cloudinaryConfig';

const upload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 },
});

export default upload;