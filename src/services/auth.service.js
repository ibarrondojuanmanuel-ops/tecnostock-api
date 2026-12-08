import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

// Validar credenciales y generar el token
export const login = (username, password) => {

    if (!username || !password) {
        const error = new Error("Usuario y contraseña obligatorios");
        error.status = 400;
        throw error;
    }

    if (
        username !== process.env.API_USER ||
        password !== process.env.API_PASSWORD
    ) {
        const error = new Error("Credenciales incorrectas");
        error.status = 401;
        throw error;
    }

    const token = jwt.sign(
        { username, role: "admin" },
        process.env.JWT_SECRET,
        {
            algorithm: "HS256",
            expiresIn: "1h"
        }
    );

    return token;
};