"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
require("./config/db");
const authRoutes_1 = __importDefault(require("./routes/authRoutes"));
const menuRoutes_1 = __importDefault(require("./routes/menuRoutes"));
const orderRoutes_1 = __importDefault(require("./routes/orderRoutes"));
dotenv_1.default.config();
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use("/api/auth", authRoutes_1.default);
app.use("/api/menu", menuRoutes_1.default);
app.use("/api/pesanan", orderRoutes_1.default);
app.use((err, _req, res, _next) => {
    const status = err?.http_code || err?.status || 502;
    console.error("Upload/server error:", {
        status,
        message: err?.message,
        error: err?.error,
    });
    if (status === 401 || status === 403) {
        return res.status(502).json({
            message: "Cloudinary menolak autentikasi upload. Periksa cloud name, API key, dan API secret.",
        });
    }
    return res.status(status).json({
        message: "Gagal mengunggah gambar ke penyimpanan",
    });
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server jalan di port ${PORT}`));
