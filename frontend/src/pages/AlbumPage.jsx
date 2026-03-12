import React, { useState } from 'react';
import { Box, Fab, Tooltip } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import Navbar from '../components/Navbar';
import UserDropdownMenu from '../components/modals/UserDropdownMenu';
import AddMemoryModal from '../components/modals/AddMemoryModal';
import Flipbook from '../components/Flipbook'; 

// DADOS DE TESTE
const mockMemories = [
  { id: 1, mediaUrl: "https://picsum.photos/id/1015/400/400", title: "Trilha na montanha", date: "15/07/23", musicTitle: "Coldplay - Here Comes The Sun", comments: "Foi muito cansativo mas a vista valeu a pena!" },
  { id: 2, mediaUrl: "https://picsum.photos/id/1018/400/400", title: "Casamento", date: "02/03/24", musicTitle: "Ed Sheeran - Yellow", comments: "O dia mais feliz das nossas vidas." },
  { id: 3, mediaUrl: "https://picsum.photos/id/1043/400/400", title: "Acampamento", date: "10/11/24", musicTitle: "Oasis - The Scientist", comments: "Fogueira, marshmallow e muita risada na beira do lago." },
  { id: 4, mediaUrl: "https://picsum.photos/id/1050/400/400", title: "Passeio na Praia", date: "25/12/24", musicTitle: "Jack Johnson - Something", comments: "Primeira vez que vimos o mar juntos, inesquecível!" }
];

const AlbumPage = () => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [anchorElUser, setAnchorElUser] = useState(null);

  const handleOpenAddModal = () => setIsAddModalOpen(true);
  const handleCloseAddModal = () => setIsAddModalOpen(false);

  const handleOpenUserMenu = (event) => setAnchorElUser(event.currentTarget);
  const handleCloseUserMenu = () => setAnchorElUser(null);

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar onOpenUserMenu={handleOpenUserMenu} />
      <UserDropdownMenu anchorEl={anchorElUser} open={Boolean(anchorElUser)} onClose={handleCloseUserMenu} onOpenSettings={() => {}} />

      {/* ÁREA DO LIVRO */}
      <Box sx={{ flexGrow: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', p: 2, overflow: 'hidden' }}>
        <Flipbook memories={mockMemories} />
      </Box>

      <Tooltip title="Adicionar memória" placement="left">
        <Fab color="primary" onClick={handleOpenAddModal} sx={{ position: 'fixed', bottom: { xs: 24, md: 40 }, right: { xs: 24, md: 40 }, boxShadow: 4 }}>
          <AddIcon />
        </Fab>
      </Tooltip>

      <AddMemoryModal open={isAddModalOpen} onClose={handleCloseAddModal} />
    </Box>
  );
};

export default AlbumPage;