import { Router } from 'express';
import * as menuController from '../controllers/menuController';
import { verifyToken, isAdmin } from '../middlewares/authMiddleware';
import upload from '../middlewares/uploadMiddleware';
const router = Router();

router.get('/', menuController.getAllMenu);
router.post('/', verifyToken, isAdmin, upload.single('gambar_menu'), menuController.createMenu);

export default router;