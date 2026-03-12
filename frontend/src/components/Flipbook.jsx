import React, { useEffect, useRef } from 'react';
import MemoryPage from './MemoryPage';

const Flipbook = ({ memories }) => {
  const bookRef = useRef(null);

  useEffect(() => {
    const $ = window.$;
    if (!$ || !$.fn.turn) return;

    const $book = $(bookRef.current);

    const timer = setTimeout(() => {
      if ($book.turn('is')) {
        $book.turn('destroy');
      }
      $book.turn({
        width: 1000,
        height: 600,
        autoCenter: true,
        display: 'double',
        gradients: true,
        elevation: 50
      });
    }, 150);

  return (
    
  );
};

export default Flipbook;