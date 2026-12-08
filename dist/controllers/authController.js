"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = exports.register = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const db_1 = __importDefault(require("../config/db"));
const register = async (req, res) => {
    const { nama, email, password, role } = req.body;
    if (!nama || !email || !password)
        return res.status(400).json({ message: 'Data tidak lengkap' });
    db_1.default.query('SELECT * FROM users WHERE email = ?', [email], async (err, results) => {
        if (err)
            return res.status(500).json({ message: err.message });
        if (results.length > 0)
            return res.status(400).json({ message: 'Email sudah terdaftar' });
        const hashedPassword = await bcryptjs_1.default.hash(password, 10);
        const userRole = role ? role : 'pelanggan';
        db_1.default.query('INSERT INTO users (nama, email, password, role) VALUES (?, ?, ?, ?)', [nama, email, hashedPassword, userRole], (err) => {
            if (err)
                return res.status(500).json({ message: err.message });
            res.status(201).json({ status: 'success', message: 'Registrasi berhasil' });
        });
    });
};
exports.register = register;
const login = (req, res) => {
    const { email, password } = req.body;
    db_1.default.query('SELECT * FROM users WHERE email = ?', [email], async (err, results) => {
        if (err)
            return res.status(500).json({ message: err.message });
        if (results.length === 0)
            return res.status(401).json({ message: 'Email salah' });
        const user = results[0];
        const validPassword = await bcryptjs_1.default.compare(password, user.password);
        if (!validPassword)
            return res.status(401).json({ message: 'Password salah' });
        const token = jsonwebtoken_1.default.sign({ id: user.id, role: user.role, nama: user.nama }, process.env.JWT_SECRET, { expiresIn: '1d' });
        res.status(200).json({ status: 'success', data: { token, role: user.role, nama: user.nama } });
    });
};
exports.login = login;
