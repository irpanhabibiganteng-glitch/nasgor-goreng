import { Request, Response } from 'express';
import pool from '../config/db';

export const createMenu = async (req: Request, res: Response) => {
  const { nama_menu, harga, deskripsi } = req.body;
  if (!req.file) return res.status(422).json({ message: 'Gambar wajib diupload' });

  try {
    const gambar_url = req.file.path;
    await pool.query('INSERT INTO menu (nama_menu, harga, deskripsi, gambar_url) VALUES (?, ?, ?, ?)', 
      [nama_menu, harga, deskripsi, gambar_url]);
    
    res.status(201).json({ status: 'success', message: 'Menu ditambahkan' });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const getAllMenu = async (req: Request, res: Response) => {
  try {
    const [results] = await pool.query('SELECT * FROM menu ORDER BY id DESC');
    res.status(200).json({ status: 'success', data: results });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};