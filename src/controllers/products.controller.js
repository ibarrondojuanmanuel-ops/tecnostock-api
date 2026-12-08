
import * as service from "../services/products.service.js";

// Manejo de errores
const handleError = (res, error) => {
    const status = error.status || 500;

    if (status === 500) {
        console.error(error);
    }

    res.status(status).json({
        error: status === 500
            ? "Error interno del servidor"
            : error.message
    });
};

// Obtener todos los productos
export const getAllProducts = async (req, res) => {
    try {
        const products = await service.getAllProducts();
        res.status(200).json(products);
    } catch (error) {
        handleError(res, error);
    }
};

// Obtener un producto por ID
export const getProductById = async (req, res) => {
    try {
        const product = await service.getProductById(req.params.id);
        res.status(200).json(product);
    } catch (error) {
        handleError(res, error);
    }
};

// Crear un producto
export const createProduct = async (req, res) => {
    try {
        const product = await service.createProduct(req.body);
        res.status(201).json(product);
    } catch (error) {
        handleError(res, error);
    }
};

// Actualizar un producto
export const updateProduct = async (req, res) => {
    try {
        const product = await service.updateProduct(
            req.params.id,
            req.body
        );

        res.status(200).json(product);
    } catch (error) {
        handleError(res, error);
    }
};

// Eliminar un producto
export const deleteProduct = async (req, res) => {
    try {
        const result = await service.deleteProduct(req.params.id);
        res.status(200).json(result);
    } catch (error) {
        handleError(res, error);
    }
};
