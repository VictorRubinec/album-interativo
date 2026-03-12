require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const prisma = require('./prisma');

const { verifyToken, isAdmin } = require('./middlewares/auth'); // Importando o porteiro
const upload = require('./middlewares/upload');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// ==========================================
// ROTAS PÚBLICAS (Não precisam de Token)
// ==========================================

// Rota para recriar o SEU usuário Admin corretamente (com senha criptografada)
app.post('/api/auth/setup-admin', async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        
        const admin = await prisma.user.create({
            data: {
                name, email, passwordHash: hashedPassword, 
                role: 'admin', status: 'approved' // Já entra aprovado!
            }
        });
        res.status(201).json({ message: 'Admin Mestre criado!', user: admin });
    } catch (error) {
        res.status(500).json({ error: 'Erro ao criar admin. Email pode já existir.' });
    }
});

// Registrar usuário comum
app.post('/api/auth/register', async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        
        await prisma.user.create({
            data: { name, email, passwordHash: hashedPassword } // status: pending padrão
        });
        res.status(201).json({ message: 'Usuário criado! Aguardando aprovação.' });
    } catch (error) {
        res.status(500).json({ error: 'Erro ao criar usuário.' });
    }
});

// Login
app.post('/api/auth/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await prisma.user.findUnique({ where: { email } });
        
        if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
            return res.status(401).json({ error: 'Credenciais inválidas.' });
        }
        if (user.status === 'pending') return res.status(403).json({ error: 'Conta não aprovada ainda.' });
        if (user.status === 'rejected') return res.status(403).json({ error: 'Conta bloqueada.' });

        const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });
        res.json({ message: 'Login sucesso!', token, user: { id: user.id, name: user.name, role: user.role } });
    } catch (error) {
        res.status(500).json({ error: 'Erro no servidor.' });
    }
});

// ==========================================
// ROTAS DE MÍDIA (Fotos e Vídeos)
// ==========================================

// Criar uma nova postagem (Requer Token Válido)
// O 'upload.single("file")' diz ao Express para procurar um arquivo no campo chamado "file"
app.post('/api/media', verifyToken, upload.single('file'), async (req, res) => {
    try {
        // 1. Verifica se o arquivo veio mesmo
        if (!req.file) {
            return res.status(400).json({ error: 'Nenhum arquivo enviado.' });
        }

        // 2. Extrai os textos que vieram junto com o arquivo
        const { title, description, eventDate, musicUrl } = req.body;

        if (!eventDate) {
            // Se der erro, apagamos o arquivo que o multer acabou de salvar para não lotar o HD
            const fs = require('fs');
            fs.unlinkSync(req.file.path); 
            return res.status(400).json({ error: 'A data do evento (eventDate) é obrigatória.' });
        }

        // 3. Define se é foto ou vídeo para salvar no banco
        const isVideo = req.file.mimetype.startsWith('video/');
        const mediaType = isVideo ? 'video' : 'image';

        // 4. Salva no banco de dados usando o Prisma
        const newMedia = await prisma.media.create({
            data: {
                title: title || null,
                description: description || null,
                eventDate: new Date(eventDate), // Converte a string da data para o formato nativo do banco
                mediaType: mediaType,
                mediaPath: req.file.filename, // Salvamos só o nome do arquivo
                musicUrl: musicUrl || null,
                uploaderId: req.user.id // Pegamos o ID do usuário diretamente do Token (graças ao nosso porteiro!)
            }
        });

        res.status(201).json({ 
            message: 'Mídia salva com sucesso!', 
            media: newMedia 
        });

    } catch (error) {
        console.error("Erro no upload:", error);
        res.status(500).json({ error: 'Erro interno ao processar a mídia.' });
    }
});

// Servir a pasta de uploads estaticamente (Para podermos ver as imagens no navegador depois)
app.use('/uploads', express.static('uploads'));

// ==========================================
// ROTAS PRIVADAS DO ADMIN (Precisam de Token E ser Admin)
// ==========================================

// Listar usuários pendentes
app.get('/api/admin/users/pending', verifyToken, isAdmin, async (req, res) => {
    try {
        const pendingUsers = await prisma.user.findMany({
            where: { status: 'pending' },
            select: { id: true, name: true, email: true, createdAt: true } // Não traz a senha!
        });
        res.json(pendingUsers);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao buscar pendentes.' });
    }
});

// Mudar status de um usuário (Aprovar ou Rejeitar)
app.patch('/api/admin/users/:id/status', verifyToken, isAdmin, async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body; // 'approved' ou 'rejected'

        if (!['approved', 'rejected', 'pending'].includes(status)) {
            return res.status(400).json({ error: 'Status inválido.' });
        }

        const updatedUser = await prisma.user.update({
            where: { id },
            data: { status }
        });
        
        res.json({ message: `Usuário ${updatedUser.name} agora está ${status}!` });
    } catch (error) {
        res.status(500).json({ error: 'Erro ao atualizar usuário.' });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});