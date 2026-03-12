import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#7E57C2', // Roxo sutil
      light: '#B085F5',
      dark: '#4D2C91',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#64B5F6', // Azul sutil
      light: '#9BE7FF',
      dark: '#2286C3',
      contrastText: '#ffffff',
    },
    background: {
      default: '#F4F5FA', // Fundo geral do site
      paper: '#FFFFFF',   // Fundo dos cartões e modais
    },
    text: {
      primary: '#2C3E50', // Cor do texto principal (azul/cinza bem escuro)
      secondary: '#7F8C8D', // Cor do texto secundário
    }
  },
  typography: {
    fontFamily: '"Poppins", "Roboto", "Helvetica", "Arial", sans-serif',
  },
});

export default theme;