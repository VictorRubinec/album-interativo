import React from 'react';
import { Paper, Box, Typography } from '@mui/material';

const Photo = ({ src, alt, text, date }) => {

    // criar um efeito de rotação aleatória entre -3 e 3 graus para cada foto, não podendo ser entre -1 e 1 
    const randomRotation = Math.random() * 6 - 3; // Gera um número entre -3 e 3
    const rotation = (randomRotation > -1 && randomRotation < 1) ? (randomRotation < 0 ? -1 : 1) : randomRotation; // Garante que não seja entre -1 e 1

  return (
    <Paper 
      elevation={4} 
      sx={{
        position: 'relative', 
        backgroundColor: '#ffffff',
        padding: '16px 16px 36px 16px', 
        width: '200px', // Tamanho fixo padrão solicitado
        margin: '0 auto',
        borderRadius: '4px', 
        boxShadow: '0 8px 20px rgba(0,0,0,0.15)', 
        transform: `rotate(${rotation}deg)`,
        transition: 'transform 0.3s ease',
        '&:hover': {
          transform: 'rotate(0deg) scale(1.02)'
        }
      }}
    >
      <Box 
        sx={{
          width: 'fit-content',
          aspectRatio: '1 / 1', 
          backgroundColor: '#e0e0e0',
          overflow: 'hidden',
          border: '1px solid rgba(0,0,0,0.05)' 
        }}
      >
        <img 
          src={src} 
          alt={alt} 
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block'
          }} 
        />
      </Box>

      {text && (
        <Typography 
          sx={{ 
            textAlign: 'center', 
            marginTop: '16px', 
            color: '#000000', 
            fontFamily: '"Caveat", cursive', 
            fontWeight: '600',
            fontSize: '1.5rem', 
            lineHeight: 1
          }}
        >
          {text}
        </Typography>
      )}

      {date && (
        <Typography 
          sx={{ 
            position: 'absolute',
            bottom: '4px',
            right: '8px',
            color: '#555555', 
            fontFamily: '"Caveat", cursive', 
            fontSize: '1.2rem',
            fontWeight: '500'
          }}
        >
          {date}
        </Typography>
      )}
    </Paper>
  );
};

export default Photo;