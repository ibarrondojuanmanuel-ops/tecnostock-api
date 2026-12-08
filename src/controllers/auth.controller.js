import * as service from "../services/auth.service.js";

// Inicio de sesión
export const login = (req, res) => {
    try {
        const { username, password } = req.body || {};

        const token = service.login(username, password);

        return res.status(200).json({
            mensaje: "Inicio de sesión exitoso",
            token: token,
            tokenType: "Bearer"
        });

    } catch (error) {
        const status = error.status || 500;

        if (status === 500) {
            console.error(error);
        }

        return res.status(status).json({
            error: status === 500
                ? "Error interno del servidor"
                : error.message
        });
    }
};