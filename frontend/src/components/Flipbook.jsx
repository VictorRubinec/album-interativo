import React, { useEffect, useRef } from 'react';
import { Box, Typography } from '@mui/material';

const Flipbook = ({ children }) => {
  const bookRef = useRef(null);

  useEffect(() => {
    // 1. Tenta encontrar as bibliotecas na janela do navegador
    const $ = window.$; 

    if (!$ || typeof $.fn.turn === 'undefined') {
      console.error("ALERTA VERMELHO: jQuery ou turn.js não foram encontrados pelo React.");
      alert("Falta carregar o jQuery ou o turn.js no index.html!");
      return;
    }

    const $book = $(bookRef.current);

    // 2. Espera 400ms para garantir que o Material UI já desenhou tudo
    const timer = setTimeout(() => {
      
      // Se já houver um livro, destrói para não duplicar (efeito do React Strict Mode)
      if ($book.turn('is')) {
        $book.turn('destroy');
      }

      // 3. Inicializa a mágica
      $book.turn({
        width: 1200, 
        height: 650, 
        elevation: 50,
        gradients: true,
        autoCenter: true,
        display: 'double'
      });
      
      console.log("Livro montado com sucesso!");

    }, 400); 

    return () => {
      clearTimeout(timer);
    };
  }, [children]);

  return (
    <Box sx={{ boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)', borderRadius: '4px' }}>
      
      {/* Container principal que o turn.js vai usar */}
      <div ref={bookRef}>
        
        {/* Capa da Frente */}
        <div className="hard" style={{ backgroundColor: '#7E57C2', width: '600px', height: '650px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', color: 'white' }}>
          <Typography variant="h3" fontWeight="bold" fontFamily="serif">Nosso Álbum</Typography>
        </div>
        
        {/* Verso da Capa da Frente */}
        <div className="hard" style={{ backgroundColor: '#FFFDF8', width: '600px', height: '650px' }}></div>

        {/* As suas MemoryPages entram aqui */}
        {children}

        {/* Verso da Capa de Trás */}
        <div className="hard" style={{ backgroundColor: '#FFFDF8', width: '600px', height: '650px' }}></div>
        
        {/* Capa de Trás */}
        <div className="hard" style={{ backgroundColor: '#7E57C2', width: '600px', height: '650px', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'white' }}>
          <Typography variant="h5" fontFamily="serif">Fim.</Typography>
        </div>

      </div>
    </Box>
  );
};

export default Flipbook;