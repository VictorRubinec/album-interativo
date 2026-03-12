const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Garante que a pasta 'uploads' exista
const uploadDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir);
}

// Configuração de onde e com qual nome o arquivo será salvo
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadDir); // Salva na pasta uploads
    },
    filename: function (req, file, cb) {
        // Gera um nome único: DataAtual-NomeOriginal
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});

// Filtro de segurança: aceitar apenas imagens e vídeos
const fileFilter = (req, file, cb) => {
    if (file.mimetype.startsWith('image/') || file.mimetype.startsWith('video/')) {
        cb(null, true);
    } else {
        cb(new Error('Formato não suportado. Apenas imagens e vídeos são permitidos!'), false);
    }
};

const upload = multer({ 
    storage: storage,
    fileFilter: fileFilter,
    limits: { fileSize: 500 * 1024 * 1024 } // Limite de 500MB por arquivo (pensando nos vídeos)
});

module.exports = upload;