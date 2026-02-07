import { AuthProvider } from '@/context/AuthContext';
import StoreProvider from '@/context/StoreProvider';
import theme from '@/theme';
import { ThemeProvider } from '@mui/material';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v13-appRouter';
import React, { ReactNode } from 'react';

interface ITemplateLayoutProps {
  children: ReactNode;
}

const ProviderTemplate = ({ children }: ITemplateLayoutProps) => {
  return (
    <AppRouterCacheProvider>
      <AuthProvider>
        <ThemeProvider theme={theme}>
          <StoreProvider>{children}</StoreProvider>
        </ThemeProvider>
      </AuthProvider>
    </AppRouterCacheProvider>
  );
};

export default ProviderTemplate;
