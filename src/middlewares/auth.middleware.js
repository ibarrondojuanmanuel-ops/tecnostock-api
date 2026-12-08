
import jwt from "jsonwebtoken";

export const authenticateToken = (req, res, next) => {

    const authHeader = req.headers.authorization;

    // Verificar que se haya enviado un token
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            error: "Token de autenticación requerido"
        });
    }

    const token = authHeader.split(" ")[1];

    try {
        // Verificar la validez del token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET,
            { algorithms: ["HS256"] }
        );

        // Verificar el rol del usuario
        if (decoded.role !== "admin") {
            return res.status(403).json({
                error: "Acceso no autorizado"
            });
        }

        req.user = decoded;

        next();

    } catch (error) {
        return res.status(401).json({
            error: "Token inválido o vencido"
        });
    }
};
