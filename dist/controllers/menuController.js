"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllMenu = exports.createMenu = void 0;
const db_1 = __importDefault(require("../config/db"));
const createMenu = (req, res) => {
    const { nama_menu, harga, deskripsi } = req.body;
    if (!req.file)
        return res.status(422).json({ message: 'Gambar wajib diupload' });
    const gambar_url = req.file.path;
    db_1.default.query('INSERT INTO menu (nama_menu, harga, deskripsi, gambar_url) VALUES (?, ?, ?, ?)', [nama_menu, harga, deskripsi, gambar_url], (err) => {
        if (err)
            return res.status(500).json({ message: err.message });
        res.status(201).json({ status: 'success', message: 'Menu ditambahkan' });
    });
};
exports.createMenu = createMenu;
const getAllMenu = (req, res) => {
    db_1.default.query('SELECT * FROM menu ORDER BY id DESC', (err, results) => {
        if (err)
            return res.status(500).json({ message: err.message });
        res.status(200).json({ status: 'success', data: results });
    });
};
exports.getAllMenu = getAllMenu;
