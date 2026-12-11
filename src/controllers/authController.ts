import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import pool from '../config/db';

export const register = async (req: Request, res: Response) => {
  const { nama, email, password, role } = req.body;
  if (!nama || !email || !password) return res.status(400).json({ message: 'Data tidak lengkap' });

  try {
    const [results]: any = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    if (results.length > 0) return res.status(400).json({ message: 'Email sudah terdaftar' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const userRole = role ? role : 'pelanggan';

    await pool.query('INSERT INTO users (nama, email, password, role) VALUES (?, ?, ?, ?)', 
      [nama, email, hashedPassword, userRole]);
    
    res.status(201).json({ status: 'success', message: 'Registrasi berhasil' });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  
  try {
    const [results]: any = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    if (results.length === 0) return res.status(401).json({ message: 'Email salah' });

    const user = results[0];
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) return res.status(401).json({ message: 'Password salah' });

    const token = jwt.sign(
      { id: user.id, role: user.role, nama: user.nama }, 
      process.env.JWT_SECRET as string, 
      { expiresIn: '1d' }
    );
    res.status(200).json({ status: 'success', data: { token, role: user.role, nama: user.nama } });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};