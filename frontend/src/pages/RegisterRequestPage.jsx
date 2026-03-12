import React, { useState } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { 
  Container, 
  Box, 
  Typography, 
  TextField, 
  Button, 
  Paper, 
  Link,
  Alert
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

const RegisterRequestPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    reason: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // No futuro, aqui faremos um POST para a API Node.js enviar o pedido
    console.log("Pedido de acesso enviado:", formData);
    
    // Mostra a mensagem de sucesso
    setSubmitted(true);
    
    // Redireciona de volta ao login após 3 segundos
    setTimeout(() => {
      navigate('/login');
    }, 3000);
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
      <Container maxWidth="sm"> {/* Um pouco mais largo que o login para acomodar a mensagem */}
        <Paper elevation={3} sx={{ p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center', borderRadius: 3 }}>
          
          <Typography component="h1" variant="h4" fontWeight="bold" color="primary" gutterBottom>
            Solicitar Acesso
          </Typography>
          
          <Typography variant="body1" color="text.secondary" textAlign="center" sx={{ mb: 4 }}>
            Este álbum é privado. Preencha os dados abaixo para pedir autorização de acesso.
          </Typography>

          {submitted ? (
            <Alert severity="success" sx={{ width: '100%', mb: 2 }}>
              Pedido enviado com sucesso! Aguarde a aprovação. A redirecionar...
            </Alert>
          ) : (
            <Box component="form" onSubmit={handleSubmit} sx={{ width: '100%' }}>
              <TextField
                margin="normal"
                required
                fullWidth
                label="Nome Completo"
                name="name"
                autoFocus
                value={formData.name}
                onChange={handleChange}
              />
              <TextField
                margin="normal"
                required
                fullWidth
                label="E-mail de contacto"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
              />
              <TextField
                margin="normal"
                required
                fullWidth
                label="Quem é você? (Motivo do acesso)"
                name="reason"
                multiline
                rows={3}
                placeholder="Ex: Sou amigo da faculdade, estive na viagem X..."
                value={formData.reason}
                onChange={handleChange}
              />
              
              <Button
                type="submit"
                fullWidth
                variant="contained"
                size="large"
                sx={{ mt: 3, mb: 3, borderRadius: 2 }}
              >
                Enviar Pedido
              </Button>
            </Box>
          )}

          <Box sx={{ width: '100%', textAlign: 'left' }}>
            <Button 
              component={RouterLink} 
              to="/login" 
              color="secondary" 
              startIcon={<ArrowBackIcon />}
              sx={{ textTransform: 'none' }}
            >
              Voltar para o Login
            </Button>
          </Box>

        </Paper>
      </Container>
    </Box>
  );
};

export default RegisterRequestPage;