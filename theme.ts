'use client';
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    white: {
      main: "#FFFFFF",  
    },
    primary: {
      main: '#2fb896',
      dark: '#468585',
      light: '#4685851A',
    },
    secondary: {
      main: '#6c757d',
      dark: '#495057',
      light: '#f8f9fa',
    },
    dark: {
      main: '#111111',
    },
    red: {
      main: '#f03b24',
      light: '#e4797a',
      dark: '	#9f0b30',
    },

    blue: {
      main: '#44C1EF',
      dark: '#3958a4',
      light: '#CAE6FF59',
    },

    purple: {
      main: '#9747FF',
      light: '6F58E940',
    },

    orange: {
      main: '#ffb800',
      dark: '#fa8936',
      light: '#FA89364D',
    },

    beige: {
      default: "#EEE7CA",
    },
  },
  typography: {
    fontFamily: 'var(--font-roboto)',
  },
  weight: {
    light: "300",
    normal: "400",
    medium: "500",
    semibold: "600",
    bold: "700",
    extrabold: "800",
  },
  components: {
    MuiTabs: {
      styleOverrides: {
        root: {
        },
        indicator: {
          display: 'none',
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontSize: '24px',
          fontWeight: '400',
          color: '#6c757d',
          borderBottom: '2px solid transparent',
          '&.Mui-selected': {
            fontSize: '24px',
            fontWeight: '500',
            color: 'black',
            borderBottom: '2px solid #2fb896',
          },
          '&:hover': {
            color: '#666',
          },
        },
      },
    },
    MuiTabPanel: {
      styleOverrides: {
        root: {
          padding: 'unset',
          paddingTop: '52px',
        },
      },
    },
    MuiInput: {
      styleOverrides: {
        input: {
          padding: '10px 20px',
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-notchedOutline': {
            border: 'none',
          },
          '& .MuiInputBase-input': {
            color: '#468585',
          },
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          '&.Mui-disabled': {
            color: '#bdbdbd',         // Couleur pour les éléments désactivés
          },
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: 'outlined',
      },
      styleOverrides: {
        root: {
          border: 'none',
          backgroundColor: 'secondary.light', // Utilise une couleur de la palette
          color: 'red',              // Couleur du texte
          borderRadius: '12px',               // Coins arrondis
          height: '48px',                     // Hauteur
          paddingLeft: '14px',                // Padding interne
          width: '100%',   
          '&:after': {
            borderBottom: 'none', // Remove underline after focus
          },                 // Largeur par défaut
        },
      },
    },
  },
  MuiTelInput: {
    styleOverrides: {
      root: {
        '& .MuiOutlinedInput-notchedOutline': {
          border: 'none',
          outline: 'none',
        },
        '& .MuiInputBase-input': {
          color: '#468585',
        },
      }
    },
    MuiTable: {
      styleOverrides: {
        root: {
          '& .MuiTableHead-root': {
            backgroundColor: '#f8f9fa', // fix color !palete colors don't work

            '& th:first-child' : {
              borderRadius: '12px 12px 12px 12px',
            },
            '& th:last-child': {
              borderRadius: '12px 12px 12px 12px',
            },

            '& .MuiTableCell-root': {
              padding: '10.5px 0 10.5px',
              color: '#6c757d', // fix color !palete colors don't work
            }
          },
          '& .MuiTableCell-root': {
            paddingTop: '28.5px',
            borderBottom: '0',
            textAlign: 'center',
          }
        }
      }
    }
  }
});

export default theme;