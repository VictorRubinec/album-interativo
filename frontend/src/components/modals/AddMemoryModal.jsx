import React, { useState } from 'react';
import { 
  Dialog, DialogTitle, DialogContent, DialogActions, 
  Button, TextField, Box, Typography, IconButton, InputAdornment, Stack 
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import SearchIcon from '@mui/icons-material/Search';
import MusicNoteIcon from '@mui/icons-material/MusicNote';

const AddMemoryModal = ({ open, onClose }) => {
  const [mediaPreview, setMediaPreview] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    date: '',
    comments: '',
    musicLink: '',
  });

  const handleMediaChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const previewUrl = URL.createObjectURL(file);
      setMediaPreview(previewUrl);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSearchMusic = () => {
    console.log("Pesquisar música:", formData.musicLink);
    alert("Pesquisa de música será aberta aqui!");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Enviando:", formData);
    onClose(); 
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      
      {/* Cabeçalho */}
      <DialogTitle sx={{ m: 0, p: 2, color: 'primary.dark', fontWeight: 'bold' }}>
        Adicionar Nova Memória
        <IconButton
          aria-label="fechar"
          onClick={onClose}
          sx={{ position: 'absolute', right: 8, top: 8, color: 'text.secondary' }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      {/* Corpo do Modal */}
      <DialogContent dividers>
        <Box component="form" id="memory-form" onSubmit={handleSubmit}>
          
          {/* Stack força os elementos a ficarem empilhados verticalmente com espaçamento (spacing=3) */}
          <Stack spacing={3}>
            
            {/* 1. Mídia: Centralizada, 100% de largura */}
            <Box
              sx={{
                border: '2px dashed',
                borderColor: 'primary.main',
                borderRadius: 2,
                width: '100%',
                height: 220, // Altura perfeita para não ocupar a tela toda
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                bgcolor: 'rgba(126, 87, 194, 0.05)',
                position: 'relative',
                overflow: 'hidden',
                cursor: 'pointer',
                '&:hover': { bgcolor: 'rgba(126, 87, 194, 0.1)' }
              }}
              component="label"
            >
              <input
                type="file"
                accept="image/*,video/*,.gif"
                hidden
                onChange={handleMediaChange}
              />
              
              {mediaPreview ? (
                <img 
                  src={mediaPreview} 
                  alt="Preview" 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                />
              ) : (
                <>
                  <CloudUploadIcon sx={{ fontSize: 50, color: 'primary.main', mb: 1 }} />
                  <Typography variant="body1" color="primary" fontWeight="500">
                    Clique para escolher a mídia
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    JPG, PNG, GIF ou MP4
                  </Typography>
                </>
              )}
            </Box>

            {/* 2. Título (100% de largura) */}
            <TextField
              name="title"
              label="Título da Foto"
              fullWidth
              value={formData.title}
              onChange={handleChange}
              placeholder="Ex: Viagem para as montanhas"
            />

            {/* 3. Linha Dividida: Data + Música */}
            <Box sx={{ display: 'flex', gap: 2, flexWrap: { xs: 'wrap', sm: 'nowrap' } }}>
              
              {/* Data pega apenas cerca de 35% do espaço */}
              <TextField
                name="date"
                label="Data"
                type="date"
                sx={{ width: { xs: '100%', sm: '35%' } }}
                InputLabelProps={{ shrink: true }}
                value={formData.date}
                onChange={handleChange}
              />

              {/* Música pega o resto do espaço disponível (flexGrow: 1) */}
              <TextField
                name="musicLink"
                label="Música (Link ou Nome)"
                sx={{ flexGrow: 1 }}
                value={formData.musicLink}
                onChange={handleChange}
                placeholder="Ex: The Beatles - Let It Be"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <MusicNoteIcon color="secondary" />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={handleSearchMusic} color="primary" edge="end">
                        <SearchIcon />
                      </IconButton>
                    </InputAdornment>
                  )
                }}
              />
            </Box>

            {/* 4. Comentário (100% de largura) */}
            <TextField
              name="comments"
              label="Comentário"
              fullWidth
              multiline
              rows={3}
              value={formData.comments}
              onChange={handleChange}
              placeholder="O que tornou este momento especial?"
            />

          </Stack>
        </Box>
      </DialogContent>

      {/* Rodapé */}
      <DialogActions sx={{ p: 2, px: 3 }}>
        <Button onClick={onClose} color="inherit">
          Cancelar
        </Button>
        <Button 
          type="submit" 
          form="memory-form" 
          variant="contained" 
          color="primary"
          sx={{ borderRadius: 2 }}
        >
          Salvar Memória
        </Button>
      </DialogActions>

    </Dialog>
  );
};

export default AddMemoryModal;