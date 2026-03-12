const jwt = require('jsonwebtoken');

// 1. Verifica se o usuário tem um Token válido
function verifyToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Pega só o token, tirando a palavra "Bearer"

    if (!token) {
        return res.status(401).json({ error: 'Acesso negado. Token não fornecido.' });
    }

    try {
        const verified = jwt.verify(token, process.env.JWT_SECRET);
        req.user = verified; // Pendura os dados do usuário (id e role) na requisição
        next(); // Deixa o usuário passar para a rota
    } catch (error) {
        res.status(400).json({ error: 'Token inválido ou expirado.' });
    }
}

// 2. Verifica se o usuário é Administrador
function isAdmin(req, res, next) {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ error: 'Acesso negado. Apenas administradores podem fazer isso.' });
    }
    next();
}

module.exports = { verifyToken, isAdmin };