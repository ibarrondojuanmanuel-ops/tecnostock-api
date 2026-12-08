
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import productsRoutes from "./src/routes/products.routes.js";
import authRoutes from "./src/routes/auth.routes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(bodyParser.json());

// Ruta de bienvenida
app.get("/", (req, res) => {
    res.json({
        mensaje: "Bienvenidos a TecnoStock API"
    });
});

// Ruta de prueba
app.get("/ping", (req, res) => {
    res.send("pong");
});

// Rutas de productos
app.use("/api/products", productsRoutes);

// Rutas de autenticación
app.use("/auth", authRoutes);

// Manejo de rutas inexistentes
app.use((req, res) => {
    res.status(404).json({
        error: "Ruta no encontrada"
    });
});

// Inicio del servidor
app.listen(PORT, () => {
    console.log(`Servidor funcionando en http://localhost:${PORT}`);
});
