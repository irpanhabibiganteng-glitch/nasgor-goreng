import { Request, Response } from 'express';
import pool from '../config/db';
import { cloudinary } from '../middlewares/cloudinaryConfig';

export const createPesanan = async (req: Request, res: Response) => {
  const { total_harga } = req.body;
  if (!req.file) return res.status(422).json({ message: 'Bukti bayar wajib diupload' });

  try {
    const bukti_bayar_url = req.file.path; 
    const public_id = req.file.filename; 

    await pool.query('INSERT INTO pesanan (user_id, total_harga, bukti_bayar_url, public_id_cloudinary) VALUES (?, ?, ?, ?)', 
      [req.user!.id, total_harga, bukti_bayar_url, public_id]);
    
    res.status(201).json({ status: 'success', message: 'Pesanan berhasil dibuat' });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const getAllPesanan = async (req: Request, res: Response) => {
  try {
    const query = `
      SELECT pesanan.*, users.nama AS nama_pembeli 
      FROM pesanan 
      JOIN users ON pesanan.user_id = users.id 
      ORDER BY pesanan.created_at DESC
    `;
    const [results] = await pool.query(query);
    res.status(200).json({ status: 'success', data: results });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const hapusBuktiBayar = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const [results]: any = await pool.query('SELECT public_id_cloudinary FROM pesanan WHERE id = ?', [id]);
    if (results.length === 0) return res.status(404).json({ message: 'Pesanan tidak ada' });

    const publicId = results[0].public_id_cloudinary;
    if (publicId) {
      // Hapus dari Cloudinary
      await cloudinary.uploader.destroy(publicId).catch((error) => {
        console.log('Gagal hapus cloudinary', error);
      });
    }

    await pool.query('UPDATE pesanan SET bukti_bayar_url = NULL, public_id_cloudinary = NULL WHERE id = ?', [id]);
    res.status(200).json({ message: 'Bukti bayar berhasil dihapus dari cloud' });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};