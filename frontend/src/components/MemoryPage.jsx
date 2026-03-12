import React from 'react';
import MemoryItem from './MemoryItem';

const MemoryPage = ({ items }) => {
  return (
    <div style={{ 
      padding: '30px', 
      height: '100%', 
      display: 'flex', 
      flexDirection: 'column', 
      gap: '40px', 
      justifyContent: 'center' 
    }}>
      {items.map((memory, index) => (
        <MemoryItem key={memory.id} memory={memory} isEven={index % 2 === 0} />
      ))}
    </div>
  );
};

export default MemoryPage;