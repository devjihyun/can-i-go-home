import React from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from './theme';
import TimeCheckApp from './TimeCheckApp';

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <TimeCheckApp />
    </ThemeProvider>
  );
}