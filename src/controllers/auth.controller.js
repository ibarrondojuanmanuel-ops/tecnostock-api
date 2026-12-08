
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

// Inicio de sesión
export const login = (req, res) => {

    const { username, password } = req.body || {};

    // Validar que se ingresaron los datos
    if (!username || !password) {
        return res.status(400).json({
            error: "Usuario y contraseña obligatorios"
        });
    }

    // Verificar las credenciales
    if (
        username !== process.env.API_USER ||
        password !== process.env.API_PASSWORD
    ) {
        return res.status(401).json({
            error: "Credenciales incorrectas"
        });
    }

    // Generar el token JWT
    const token = jwt.sign(
        { username, role: "admin" },
        process.env.JWT_SECRET,
        {
            algorithm: "HS256",
            expiresIn: "1h"
        }
    );

    // Devolver el token
    return res.status(200).json({
        mensaje: "Inicio de sesión exitoso",
        token: token,
        tokenType: "Bearer"
    });
};
