import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import "./config/db"; // Koneksi Database

// Sesuaikan nama import ini dengan nama file asli di folder routes Anda
import authRoutes from "./routes/authRoutes";
import menuRoutes from "./routes/menuRoutes";
import orderRoutes from "./routes/orderRoutes"; // Jika nama file Anda pesananRoutes, ganti jadi pesananRoutes

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/menu", menuRoutes);
app.use("/api/pesanan", orderRoutes);

// CUSTOM ERROR HANDLER (Kode bagus dari Anda sebelumnya)
app.use(
  (
    err: any,
    _req: express.Request,
    res: express.Response,
    _next: express.NextFunction,
  ) => {
    const status = err?.http_code || err?.status || 502;
    console.error("Upload/server error:", {
      status,
      message: err?.message,
      error: err?.error,
    });

    if (status === 401 || status === 403) {
      return res.status(502).json({
        message:
          "Cloudinary menolak autentikasi upload. Periksa cloud name, API key, dan API secret.",
      });
    }

    return res.status(status).json({
      message: "Gagal mengunggah gambar ke penyimpanan",
    });
  },
);

// PENGATURAN AGAR BISA JALAN DI LAPTOP & VERCEL
if (process.env.NODE_ENV !== "production") {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log(`Server jalan di port ${PORT}`));
}

// WAJIB UNTUK VERCEL
export default app;