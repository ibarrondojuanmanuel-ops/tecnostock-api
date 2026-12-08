
import { db } from "../config/firebase.js";
import {
    collection,
    getDocs,
    getDoc,
    doc,
    addDoc,
    updateDoc,
    deleteDoc
} from "firebase/firestore";

const productsCollection = collection(db, "products");

// Obtener todos los productos
export const getAllProducts = async () => {
    const snapshot = await getDocs(productsCollection);

    return snapshot.docs.map((doc) => ({
        ...doc.data(),
        id: doc.id
    }));
};

// Obtener un producto por ID
export const getProductById = async (id) => {
    const docRef = doc(db, "products", id);
    const snapshot = await getDoc(docRef);

    if (!snapshot.exists()) {
        return null;
    }

    return {
        ...snapshot.data(),
        id: snapshot.id
    };
};

// Crear un producto
export const createProduct = async (product) => {
    const docRef = await addDoc(productsCollection, product);

    return {
        ...product,
        id: docRef.id
    };
};

// Actualizar un producto
export const updateProduct = async (id, product) => {
    const docRef = doc(db, "products", id);

    await updateDoc(docRef, product);

    return await getProductById(id);
};

// Eliminar un producto
export const deleteProduct = async (id) => {
    const docRef = doc(db, "products", id);

    await deleteDoc(docRef);
};
