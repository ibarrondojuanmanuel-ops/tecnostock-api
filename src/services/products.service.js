
import * as model from "../models/products.model.js";

// Validar los datos de un producto
const validateProduct = (product) => {
    if (
        !product ||
        typeof product.nombre !== "string" ||
        !product.nombre.trim() ||
        typeof product.categoria !== "string" ||
        !product.categoria.trim() ||
        !Number.isFinite(product.precio) ||
        product.precio <= 0 ||
        !Number.isInteger(product.stock) ||
        product.stock < 0
    ) {
        const error = new Error("Datos del producto inválidos");
        error.status = 400;
        throw error;
    }

    return {
        nombre: product.nombre.trim(),
        categoria: product.categoria.trim(),
        precio: product.precio,
        stock: product.stock
    };
};

// Obtener todos los productos
export const getAllProducts = async () => {
    return await model.getAllProducts();
};

// Obtener un producto por ID
export const getProductById = async (id) => {
    const product = await model.getProductById(id);

    if (!product) {
        const error = new Error("Producto no encontrado");
        error.status = 404;
        throw error;
    }

    return product;
};

// Crear un producto
export const createProduct = async (product) => {
    const validProduct = validateProduct(product);

    return await model.createProduct(validProduct);
};

// Actualizar un producto
export const updateProduct = async (id, product) => {
    await getProductById(id);

    const validProduct = validateProduct(product);

    return await model.updateProduct(id, validProduct);
};

// Eliminar un producto
export const deleteProduct = async (id) => {
    await getProductById(id);

    await model.deleteProduct(id);

    return { mensaje: "Producto eliminado correctamente" };
};
