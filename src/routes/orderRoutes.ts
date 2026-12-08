import { Router } from 'express';
import * as orderController from '../controllers/orderController';
import { verifyToken, isAdmin } from '../middlewares/authMiddleware';
import upload from '../middlewares/uploadMiddleware';
const router = Router();

router.post('/', verifyToken, upload.single('bukti_bayar'), orderController.createPesanan);
router.delete('/:id/bukti', verifyToken, isAdmin, orderController.hapusBuktiBayar);

export default router;