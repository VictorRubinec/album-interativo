import React from 'react';
import { Box } from '@mui/material';

const MemoryPage = ({ children, isLeftPage }) => {
  return (
    // 1. Retirámos o overflow: 'hidden' para deixar a sombra aparecer inteira
    // 2. Trocámos o backgroundColor inline por uma className
    <div className="album-page-container" style={{ width: '600px', height: '750px' }}>
      
      <Box 
        sx={{
          backgroundColor: '#FFFDF8',
          height: '730px', 
          width: '590px',  
          margin: isLeftPage ? '10px 0 10px 10px' : '10px 10px 10px 0',
          padding: '25px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-start',
          alignItems: 'center',
          gap: '40px',
          boxSizing: 'border-box',
          boxShadow: isLeftPage 
            ? 'inset -25px 0 20px -20px rgba(0,0,0,0.2)' 
            : 'inset 25px 0 20px -20px rgba(0,0,0,0.2)',
          borderRight: isLeftPage ? '2px solid rgba(0,0,0,0.15)' : 'none',
          borderLeft: !isLeftPage ? '2px solid rgba(0,0,0,0.15)' : 'none',
        }}
      >
        {children}
      </Box>

    </div>
  );
};

export default MemoryPage;