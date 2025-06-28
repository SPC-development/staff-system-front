'use client';

import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    white: {
      main: '#FFFFFF',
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
      default: '#EEE7CA',
    },
  },
  typography: {
    fontFamily: 'var(--font-roboto)',
  },
  weight: {
    light: '300',
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
  },
  components: {
    MuiTabs: {
      styleOverrides: {
        root: {},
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
    MuiInput: {
      styleOverrides: {
        input: {
          padding: '10px 20px',
        },
      },
    },

    MuiTextField: {
      defaultProps: {
        variant: 'outlined',
      },
      styleOverrides: {
        root: {
          '&:after': {
            borderBottom: 'none',
          },
        },
      },
    },
    MuiInputBase: {
      styleOverrides: {
        root: {
          '&:hover': {
            border: 'none',
          },
          '&:focused': {
            border: 'none',
          },
        },
      },
    },
    MuiFilledInput: {
      styleOverrides: {
        root: {
          background: 'none',
          border: 'none',
          '&.Mui-focused': {
            border: 'none',
            background: 'none',
          },
          '&.Mui-disabled': {
            background: 'none',
            '&:before': {
              border: 'none',
            },
            '&:after': {
              border: 'none',
            },
          },
          '&:before': {
            border: 'none',
          },
          '&:after': {
            border: 'none',
          },
          '&:hover': {
            border: 'none',
            background: 'none',
            '&:not(.Mui-disabled, .Mui-error)': {
              '&:before': {
                border: 'none',
              },
            },
            '&:before': {
              border: 'none',
            },
          },
          '&:focused': {
            border: 'none',
          },
        },
        input: {
          borderRadius: '12px',
          padding: '10px 16px',
          backgroundColor: 'rgba(248, 249, 250, 1)',
          '&:after': {
            border: 'none',
          },
          '&:before': {
            border: 'none',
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
        },
      },
    },
    MuiAvatar: {
      styleOverrides: {
        root: {
          width: '45px',
          height: '45px',
        },
      },
    },
    MuiAccordion: {
      styleOverrides: {
        root: {
          border: '1px solid #6c757d',
          borderRadius: '12px',
          marginBottom: '16px',
          padding: '18px 20px',
          boxShadow: 'unset',
          '&.Mui-expanded': {
            border: '1px solid #2fb896',
          },
        },
      },
    },
    MuiAccordionSummary: {
      styleOverrides: {
        content: {
          fontSize: '30px',
          margin: 'unset',
        },
      },
    },
    MuiTable: {
      styleOverrides: {
        root: {
          '& .MuiTableHead-root': {
            backgroundColor: '#f8f9fa',
            color: '#000000',

            '& th:first-child': {
              borderRadius: '12px 12px 12px 12px',
            },
            '& th:last-child': {
              borderRadius: '12px 12px 12px 12px',
            },

            '& .MuiTableCell-root': {
              padding: '10.5px 0 10.5px',
              color: '#000000',
            },
          },
          '& .MuiTableCell-root': {
            paddingTop: '28.5px',
            borderBottom: '0',
            textAlign: 'center',
          },
        },
      },
    },

    MuiTableContainer: {
      styleOverrides: {
        root: {
          borderRadius: '12px',
          overflow: 'hidden',
          boxShadow: 'none',
          backgroundColor: '#fff',
        },
      },
    },

    MuiTableHead: {
      styleOverrides: {
        root: {
          backgroundColor: '#f8f9fa',
        },
      },
    },

    MuiTableRow: {
      styleOverrides: {
        root: {
          '&:hover': {
            backgroundColor: '#f9fafb',
          },
          cursor: 'pointer',
        },
      },
    },

    MuiTableCell: {
      styleOverrides: {
        root: {
          '&.MuiTableCell-root': {
            padding: '16px 24px !important',
            textAlign: 'left !important',
          },
        },
        head: {
          fontSize: '1.125rem',
          fontWeight: 600,
          color: '#0891b2',
          backgroundColor: '#f9fafb',
          '&.MuiTableCell-head': {
            padding: '16px 24px !important',
          },
        },
        body: {
          fontSize: '1rem',
          fontWeight: 500,
          color: '#374151',
          '&.MuiTableCell-body': {
            padding: '16px 24px !important',
          },
        },
      },
    },
  },
});

export default theme;
