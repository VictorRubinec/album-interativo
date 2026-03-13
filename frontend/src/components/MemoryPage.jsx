import React from 'react';
import { Box } from '@mui/material';

const MemoryPage = ({ children, pageNumber, isLeftPage }) => {
  return (
    <Box 
      sx={{
        width: '600px', // Metade do livro aberto (que terá 1000px no total)
        height: '650px', 
        backgroundColor: '#FFFDF8',
        
        // Efeito de Lombada (Sombra na dobra do meio do livro)
        boxShadow: isLeftPage 
          ? 'inset -15px 0 20px -15px rgba(0,0,0,0.15)' // Sombra interna no lado direito
          : 'inset 15px 0 20px -15px rgba(0,0,0,0.15)', // Sombra interna no lado esquerdo
        
        // Borda sutil para separar as duas páginas no meio
        borderRight: isLeftPage ? '1px solid rgba(0,0,0,0.05)' : 'none',
        borderLeft: !isLeftPage ? '1px solid rgba(0,0,0,0.05)' : 'none',
        
        padding: '30px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {children}
      
      {/* Número da página (Fica no canto esquerdo se for a página da esquerda, e no direito se for a da direita) */}
      {pageNumber && (
        <Box 
          sx={{ 
            position: 'absolute', 
            bottom: '20px', 
            left: isLeftPage ? '30px' : 'auto',
            right: !isLeftPage ? '30px' : 'auto',
            opacity: 0.3, 
            fontFamily: 'serif',
            fontSize: '1.2rem'
          }}
        >
          {pageNumber}
        </Box>
      )}
    </Box>
  );
};

export default MemoryPage;