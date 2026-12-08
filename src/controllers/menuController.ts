import { Request, Response } from 'express';
import db from '../config/db';

export const createMenu = (req: Request, res: Response) => {
  const { nama_menu, harga, deskripsi } = req.body;
  if (!req.file) return res.status(422).json({ message: 'Gambar wajib diupload' });

  const gambar_url = req.file.path; 
  db.query('INSERT INTO menu (nama_menu, harga, deskripsi, gambar_url) VALUES (?, ?, ?, ?)', 
    [nama_menu, harga, deskripsi, gambar_url], 
    (err) => {
      if (err) return res.status(500).json({ message: err.message });
      res.status(201).json({ status: 'success', message: 'Menu ditambahkan' });
  });
};

export const getAllMenu = (req: Request, res: Response) => {
  db.query('SELECT * FROM menu ORDER BY id DESC', (err, results) => {
    if (err) return res.status(500).json({ message: err.message });
    res.status(200).json({ status: 'success', data: results });
  });
};