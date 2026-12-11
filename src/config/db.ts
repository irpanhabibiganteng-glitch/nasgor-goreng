import mysql from "mysql2/promise"; // WAJIB pakai /promise
import dotenv from "dotenv";

dotenv.config();

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 5, // Vercel merekomendasikan limit yang wajar
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 10000,
  ssl: process.env.DB_HOST?.includes("aivencloud.com")
    ? { rejectUnauthorized: false }
    : undefined,
});

// Tes koneksi saat server menyala
pool.getConnection()
  .then((connection) => {
    console.log("✅ Berhasil terhubung ke database melalui pool.");
    connection.release();
  })
  .catch((err) => {
    console.error("❌ Gagal terhubung ke database:", err);
  });

export default pool;