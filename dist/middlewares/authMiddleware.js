"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.isAdmin = exports.verifyToken = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const verifyToken = (req, res, next) => {
    const token = req.headers['authorization']?.split(' ')[1];
    if (!token)
        return res.status(401).json({ message: 'Akses ditolak' });
    jsonwebtoken_1.default.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err)
            return res.status(401).json({ message: 'Token tidak valid' });
        req.user = decoded;
        next();
    });
};
exports.verifyToken = verifyToken;
const isAdmin = (req, res, next) => {
    if (req.user?.role !== 'admin')
        return res.status(403).json({ message: 'Hanya Admin!' });
    next();
};
exports.isAdmin = isAdmin;
