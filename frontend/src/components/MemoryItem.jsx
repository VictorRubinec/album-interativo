import React from 'react';
import { Box, Typography, Paper, IconButton } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import MusicNoteIcon from '@mui/icons-material/MusicNote';

const MemoryItem = ({ memory, isEven }) => {
  return (
    <Box sx={{ 
      display: 'flex', 
      flexDirection: isEven ? 'row' : 'row-reverse', // Alterna a posição
      gap: 3, 
      alignItems: 'center',
      width: '100%'
    }}>
      
      {/* Polaroid (Foto) */}
      <Paper elevation={3} sx={{ width: '45%', p: 1.5, pb: 4, borderRadius: 1, bgcolor: '#fff' }}>
        <Box sx={{ width: '100%', height: '160px', bgcolor: '#e0e0e0', overflow: 'hidden' }}>
          <img 
            src={memory.mediaUrl} 
            alt={memory.title} 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
          />
        </Box>
        <Typography variant="subtitle2" sx={{ display: 'block', textAlign: 'center', mt: 1.5, fontWeight: 'bold' }}>
          {memory.title}
        </Typography>
      </Paper>

      {/* Textos e Música */}
      <Box sx={{ width: '55%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1, color: 'text.primary' }}>
          <MusicNoteIcon fontSize="small" sx={{ color: 'secondary.main' }} />
          <Typography variant="body2" fontWeight="600">{memory.musicTitle}</Typography>
        </Box>
        
        <Typography variant="body2" color="text.secondary" fontStyle="italic" sx={{ lineHeight: 1.6 }}>
          "{memory.comments}"
        </Typography>

        {/* Botão de Editar */}
        <IconButton size="small" sx={{ position: 'absolute', bottom: -20, right: -10, color: 'primary.light' }}>
          <EditIcon fontSize="small" />
        </IconButton>
      </Box>

    </Box>
  );
};

export default MemoryItem;