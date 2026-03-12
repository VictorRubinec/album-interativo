import React from 'react';
import { AppBar, Toolbar, Typography, IconButton, Avatar, Box } from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';

const Navbar = ({ onOpenUserMenu }) => {
  return (
    <AppBar 
      position="static" 
      color="transparent" 
      elevation={0} 
      sx={{ borderBottom: '1px solid rgba(0,0,0,0.05)', bgcolor: 'background.paper' }}
    >
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
        
        {/* Espaçador invisível para manter o título centrado */}
        <Box sx={{ width: 48 }} />

        {/* Título Central */}
        <Typography 
          variant="h6" 
          component="div" 
          sx={{ fontWeight: '600', color: 'text.primary' }}
        >
          Páginas
        </Typography>

        {/* Ícone de Perfil (Direita) */}
        <IconButton 
          size="large"
          edge="end" 
          onClick={onOpenUserMenu} 
          aria-label="perfil do utilizador"
        >
          <Avatar sx={{ bgcolor: 'secondary.main', color: '#fff' }}>
            <PersonIcon />
          </Avatar>
        </IconButton>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;