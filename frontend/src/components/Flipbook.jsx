import React, { useEffect, useRef } from 'react'
import { Box, Typography } from '@mui/material'

const Flipbook = ({ children }) => {
  const bookRef = useRef(null)

  useEffect(() => {
    const $ = window.$
    if (!$ || !$.fn.turn) return

    const $book = $(bookRef.current)

    const timer = setTimeout(() => {
      if ($book.turn('is')) $book.turn('destroy')

      $book.turn({
        width: 1200,
        height: 750,
        elevation: 0, // Reduzimos a elevação para a folha não "subir" tanto
        gradients: true,
        autoCenter: true,
        acceleration: false, // DESLIGAMOS a aceleração de hardware
        display: 'double'
      });
    }, 300)

    // FUNÇÃO DAS SETAS DO TECLADO
    const handleKeyDown = e => {
      if (e.key === 'ArrowLeft') {
        $book.turn('previous') // Volta a página
      } else if (e.key === 'ArrowRight') {
        $book.turn('next') // Avança a página
      }
    }

    // Ativa o escutador do teclado
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      clearTimeout(timer)
      // Remove o escutador quando o componente desmontar (boas práticas)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [children])

  return (
    <Box
      sx={{
        backgroundColor: '#7E57C2',
        display: 'inline-block',
        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)',
        borderRadius: '4px'
      }}
    >
      <div ref={bookRef}>
        <div
          className='hard'
          style={{
            backgroundColor: '#7E57C2',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            color: 'white'
          }}
        >
          <Typography variant='h3' fontWeight='bold' fontFamily='serif'>
            Nosso Álbum
          </Typography>
        </div>

        <div
          className='hard'
          style={{
            backgroundColor: '#7E57C2',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center'
          }}
        >
          <Box
            sx={{
              border: '2px dashed #7E57C2',
              borderRadius: '10px',
              padding: '40px',
              backgroundColor: '#F4EBFA',
              textAlign: 'center',
              width: '70%',
              boxShadow: '0 4px 15px rgba(0,0,0,0.05)'
            }}
          >
            <Typography
              variant='h6'
              fontFamily='serif'
              color='primary.main'
              gutterBottom
            >
              Este álbum é dedicado a
            </Typography>
            <Typography
              variant='h3'
              fontFamily="'Caveat', cursive"
              color='text.primary'
              sx={{ mt: 2 }}
            >
              Nossas Memórias
            </Typography>
          </Box>
        </div>

        {/* As páginas com os MemoryItems entram aqui */}
        {children}

        <div className='hard' style={{ backgroundColor: '#7E57C2' }}></div>

        <div
          className='hard'
          style={{
            backgroundColor: '#7E57C2',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            color: 'white'
          }}
        >
          <Typography variant='h5' fontFamily='serif'>
            Fim.
          </Typography>
        </div>
      </div>
    </Box>
  )
}

export default Flipbook
