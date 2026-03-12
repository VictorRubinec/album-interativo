import React from 'react';
import { Menu, MenuItem, ListItemIcon, ListItemText, Divider } from '@mui/material';
import SettingsIcon from '@mui/icons-material/Settings';
import LogoutIcon from '@mui/icons-material/Logout';
import { useNavigate } from 'react-router-dom';

const UserDropdownMenu = ({ anchorEl, open, onClose, onOpenSettings }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    onClose();
    // No futuro: limpar token/sessão do utilizador aqui
    navigate('/login');
  };

  const handleSettingsClick = () => {
    onClose();
    onOpenSettings();
  };

  return (
    <Menu
      anchorEl={anchorEl}
      open={open}
      onClose={onClose}
      onClick={onClose}
      transformOrigin={{ horizontal: 'right', vertical: 'top' }}
      anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      PaperProps={{
        elevation: 3,
        sx: { mt: 1.5, minWidth: 200, borderRadius: 2 }
      }}
    >
      <MenuItem onClick={handleSettingsClick}>
        <ListItemIcon>
          <SettingsIcon fontSize="small" color="primary" />
        </ListItemIcon>
        <ListItemText>Configurações</ListItemText>
      </MenuItem>
      
      <Divider />
      
      <MenuItem onClick={handleLogout}>
        <ListItemIcon>
          <LogoutIcon fontSize="small" color="error" />
        </ListItemIcon>
        <ListItemText sx={{ color: 'error.main' }}>Sair</ListItemText>
      </MenuItem>
    </Menu>
  );
};

export default UserDropdownMenu;