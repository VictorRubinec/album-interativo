import React from 'react';
import MemoryItem from './components/MemoryItem';
import MemoryPage from './components/MemoryPage';
import Flipbook from './components/Flipbook';
import { Box } from '@mui/material';

const App = () => {
  // Dados simulados
  const mockMemory1 = {
    mediaUrl: "https://picsum.photos/id/1015/400/400",
    title: "Nas Montanhas",
    date: "12/04/24",
    musicId: "1",
    musicTitle: "Coldplay - Yellow",
    comments: [{ id: 1, userId: "Vitor", text: "O ar lá em cima era incrível!" }]
  };

  const mockMemory2 = {
    mediaUrl: "https://picsum.photos/id/1043/400/400",
    title: "Dia de Praia",
    date: "15/08/24",
    musicId: "2",
    musicTitle: "Jack Johnson",
    comments: [{ id: 2, userId: "Ana", text: "A água estava gelada, mas foi ótimo." }]
  };

  const mockMemory3 = {
    mediaUrl: "https://picsum.photos/id/1018/400/400",
    title: "Acampamento",
    date: "20/09/24",
    musicId: "3",
    musicTitle: "Oasis",
    comments: [{ id: 3, userId: "Vitor", text: "Fogueira e marshmallow." }]
  };

  return (
    <Box 
      sx={{ 
        padding: '25px', 
        backgroundColor: '#E9ECEF', 
        minHeight: '100vh', 
        maxWidth: '100vw', // 1. Trava a largura máxima no tamanho do monitor
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center',
        overflow: 'hidden', // 2. A GUILHOTINA: Corta o quadrado invisível do turn.js
        boxSizing: 'border-box'
      }}
    >
      
      <Flipbook>
        
        {/* Folha 1 (Página 1 - Esquerda) */}
        <MemoryPage isLeftPage={false} pageNumber={1}>
          <MemoryItem memory={mockMemory1} textPosition="right" />
          <MemoryItem memory={mockMemory1} textPosition="left" />
        </MemoryPage>

        {/* Folha 1 (Página 2 - Direita) */}
        <MemoryPage isLeftPage={true} pageNumber={2}>
          <MemoryItem memory={mockMemory2} textPosition="left" />
        </MemoryPage>

        {/* Folha 2 (Página 3 - Esquerda) -> Ao clicar na página 2, ele vira para esta! */}
        <MemoryPage isLeftPage={false} pageNumber={3}>
          <MemoryItem memory={mockMemory3} textPosition="right" />
        </MemoryPage>

        {/* Folha 2 (Página 4 - Direita) -> Em branco só para fechar o par */}
        <MemoryPage isLeftPage={true} pageNumber={4}>
           {/* Deixei vazio propositalmente para simular o fim do álbum */}
        </MemoryPage>

      </Flipbook>

    </Box>
  );
};

export default App;