import { Request, Response } from 'express';
import db from '../config/db';
import { cloudinary } from '../middlewares/cloudinaryConfig';

export const createPesanan = (req: Request, res: Response) => {
  const { total_harga } = req.body;
  if (!req.file) return res.status(422).json({ message: 'Bukti bayar wajib diupload' });

  const bukti_bayar_url = req.file.path; 
  const public_id = req.file.filename; 

  db.query('INSERT INTO pesanan (user_id, total_harga, bukti_bayar_url, public_id_cloudinary) VALUES (?, ?, ?, ?)', 
    [req.user!.id, total_harga, bukti_bayar_url, public_id], 
    (err) => {
      if (err) return res.status(500).json({ message: err.message });
      res.status(201).json({ status: 'success', message: 'Pesanan berhasil dibuat' });
  });
};

export const hapusBuktiBayar = (req: Request, res: Response) => {
  const { id } = req.params;
  db.query('SELECT public_id_cloudinary FROM pesanan WHERE id = ?', [id], async (err, results: any) => {
    if (err) return res.status(500).json({ message: err.message });
    if (results.length === 0) return res.status(404).json({ message: 'Pesanan tidak ada' });
    
    const publicId = results[0].public_id_cloudinary;
    if (publicId) {
      try {
        await cloudinary.uploader.destroy(publicId);
      } catch (error) {
        console.error('Gagal hapus cloudinary', error);
        return res.status(502).json({ message: 'Gagal menghapus bukti bayar dari cloud' });
      }
    }

    db.query('UPDATE pesanan SET bukti_bayar_url = NULL, public_id_cloudinary = NULL WHERE id = ?', [id], (err) => {
      if (err) return res.status(500).json({ message: err.message });
      res.status(200).json({ message: 'Bukti bayar berhasil dihapus dari cloud' });
    });
  });
};