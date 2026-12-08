"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mysql2_1 = __importDefault(require("mysql2"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const db = mysql2_1.default.createConnection({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    // Otomatis pakai SSL jika terhubung ke Aiven, dan bypass verifikasi file
    ssl: process.env.DB_HOST?.includes("aivencloud.com")
        ? { rejectUnauthorized: false }
        : undefined,
});
db.connect((err) => {
    if (err) {
        console.error("Koneksi Gagal:", err);
    }
    else {
        console.log(`Berhasil terhubung ke database: ${process.env.DB_NAME}`);
    }
});
exports.default = db;
