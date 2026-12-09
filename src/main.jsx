import React from 'react';


import ReactDOM from 'react-dom/client';
import { createTheme, MantineProvider } from '@mantine/core';
import '@mantine/core/styles.css';
import './styles.css';
import App from './App.jsx';

const theme = createTheme({
  primaryColor: 'cyan',
  defaultRadius: 'md',
  fontFamily: 'Inter, Arial, sans-serif',
  headings: {
    fontFamily: 'Space Grotesk, Inter, Arial, sans-serif',
    fontWeight: '700',
  },
  colors: {
    cyan: [
      '#e4fdff',
      '#c9f8fc',
      '#a0eff8',
      '#70e6f4',
      '#42ddeb',
      '#23d3e4',
      '#12bfd1',
      '#0e9bab',
      '#0c7d8b',
      '#0a626d',
    ],
  },
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <MantineProvider theme={theme} defaultColorScheme="dark" forceColorScheme="dark">
      <App />
    </MantineProvider>
  </React.StrictMode>,
);
