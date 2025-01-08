'use client';
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
      primary: {
        main: '#2FB896', // أخضر رئيسي
        dark: '#376BB2',
        light: '#2FB896CC'
      },
      secondary: {
        main: '#6C757D', // رمادي داكن
      },
  },
  typography: {
    fontFamily: 'var(--font-roboto)',
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: "8px",
          textTransform: "none",
          padding: "8px 16px",
          fontWeight: "777",
        }
      }
    }
  }
});

export default theme;