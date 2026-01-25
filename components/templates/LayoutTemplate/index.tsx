import StoreProvider from '@/context/StoreProvider';
import theme from '@/theme';
import { ThemeProvider } from '@mui/material';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v13-appRouter';
import React, { ReactNode } from 'react';

interface ITemplateLayoutProps {
  children: ReactNode;
}

const LayoutTemplate = ({ children }: ITemplateLayoutProps) => {
  return (
    <AppRouterCacheProvider>
      <ThemeProvider theme={theme}>
        <StoreProvider>{children}</StoreProvider>
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
};

export default LayoutTemplate;
