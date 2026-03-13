import React from 'react';
import { Box, Typography, Avatar, Stack } from '@mui/material';
import MusicNoteIcon from '@mui/icons-material/MusicNote';
import Photo from './Photo';

const MemoryItem = ({ memory, textPosition = 'right' }) => {
  const isTextLeft = textPosition === 'left';

  return (
    <Box 
      sx={{ 
        display: 'flex', 
        flexDirection: { xs: 'column', md: isTextLeft ? 'row-reverse' : 'row' }, 
        // Mudámos para flex-start para que, se houver muitos comentários, a foto fique no topo e não no meio
        alignItems: { xs: 'center', md: 'flex-start' }, 
        justifyContent: 'center',
        gap: 4, 
        width: '100%',
        padding: '20px'
      }}
    >
      {/* 1. Área da Foto */}
      <Box>
        <Photo 
          src={memory.mediaUrl} 
          alt={memory.title} 
          text={memory.title}
          date={memory.date} 
        />
      </Box>

      {/* 2. Área da Música e Lista de Comentários */}
      <Box 
        sx={{ 
          display: 'flex',
          flexDirection: 'column',
          alignItems: { xs: 'center', md: isTextLeft ? 'flex-end' : 'flex-start' },
          textAlign: { xs: 'center', md: isTextLeft ? 'right' : 'left' },
          gap: 2.5, // Espaçamento um pouco maior entre a música e o início dos comentários
          width: { xs: '100%', md: '300px' } 
        }}
      >
        {/* Música (Agora usando musicId) */}
        {memory.musicId && (
          <Box sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: 1, 
            color: 'secondary.main',
            flexDirection: { xs: 'row', md: isTextLeft ? 'row-reverse' : 'row' }
          }}>
            <MusicNoteIcon fontSize="small" />
            <Typography variant="body2" fontWeight="600" sx={{ letterSpacing: 0.5 }}>
              {/* No futuro, a API trará o nome baseado no ID. Usamos o title como fallback provisório */}
              {memory.musicTitle || `Música ID: ${memory.musicId}`}
            </Typography>
          </Box>
        )}

        {/* Lista de Comentários */}
        {memory.comments && memory.comments.length > 0 && (
          <Stack spacing={2} sx={{ width: '100%' }}>
            {memory.comments.map((comment, index) => (
              <Box 
                key={comment.id || index}
                sx={{ 
                  display: 'flex', 
                  alignItems: 'flex-start', 
                  gap: 1.5,
                  flexDirection: { xs: 'row', md: isTextLeft ? 'row-reverse' : 'row' },
                  textAlign: { xs: 'left', md: isTextLeft ? 'right' : 'left' }
                }}
              >
                {/* Avatar renderizado com base no userId */}
                <Avatar 
                  sx={{ 
                    width: 32, 
                    height: 32, 
                    bgcolor: 'primary.light',
                    fontSize: '1rem',
                    mt: -0.5 
                  }}
                >
                  {/* Mostra a primeira letra do ID do usuário como fallback provisório */}
                  {comment.userId ? comment.userId.charAt(0).toUpperCase() : '?'}
                </Avatar>

                <Typography 
                  sx={{ 
                    color: '#000000', 
                    fontFamily: '"Indie Flower", cursive', 
                    fontSize: '1.2rem', 
                    lineHeight: 1.5
                  }}
                >
                  {comment.text}
                </Typography>
              </Box>
            ))}
          </Stack>
        )}
      </Box>
    </Box>
  );
};

export default MemoryItem;