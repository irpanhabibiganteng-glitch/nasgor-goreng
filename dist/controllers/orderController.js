"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.hapusBuktiBayar = exports.createPesanan = void 0;
const db_1 = __importDefault(require("../config/db"));
const cloudinaryConfig_1 = require("../middlewares/cloudinaryConfig");
const createPesanan = (req, res) => {
    const { total_harga } = req.body;
    if (!req.file)
        return res.status(422).json({ message: 'Bukti bayar wajib diupload' });
    const bukti_bayar_url = req.file.path;
    const public_id = req.file.filename;
    db_1.default.query('INSERT INTO pesanan (user_id, total_harga, bukti_bayar_url, public_id_cloudinary) VALUES (?, ?, ?, ?)', [req.user.id, total_harga, bukti_bayar_url, public_id], (err) => {
        if (err)
            return res.status(500).json({ message: err.message });
        res.status(201).json({ status: 'success', message: 'Pesanan berhasil dibuat' });
    });
};
exports.createPesanan = createPesanan;
const hapusBuktiBayar = (req, res) => {
    const { id } = req.params;
    db_1.default.query('SELECT public_id_cloudinary FROM pesanan WHERE id = ?', [id], async (err, results) => {
        if (err)
            return res.status(500).json({ message: err.message });
        if (results.length === 0)
            return res.status(404).json({ message: 'Pesanan tidak ada' });
        const publicId = results[0].public_id_cloudinary;
        if (publicId) {
            try {
                await cloudinaryConfig_1.cloudinary.uploader.destroy(publicId);
            }
            catch (error) {
                console.error('Gagal hapus cloudinary', error);
                return res.status(502).json({ message: 'Gagal menghapus bukti bayar dari cloud' });
            }
        }
        db_1.default.query('UPDATE pesanan SET bukti_bayar_url = NULL, public_id_cloudinary = NULL WHERE id = ?', [id], (err) => {
            if (err)
                return res.status(500).json({ message: err.message });
            res.status(200).json({ message: 'Bukti bayar berhasil dihapus dari cloud' });
        });
    });
};
exports.hapusBuktiBayar = hapusBuktiBayar;
