
import { Router } from "express";
import * as controller from "../controllers/products.controller.js";
import { authenticateToken } from "../middlewares/auth.middleware.js";

const router = Router();

// Rutas públicas
router.get("/", controller.getAllProducts);
router.get("/:id", controller.getProductById);

// Rutas protegidas con JWT
router.post("/create", authenticateToken, controller.createProduct);
router.put("/:id", authenticateToken, controller.updateProduct);
router.delete("/:id", authenticateToken, controller.deleteProduct);

export default router;
