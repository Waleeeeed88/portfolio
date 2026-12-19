import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import './site.css';
import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {Theme, defineTheme} from '@astryxdesign/core/theme';
import {themes} from './astryx-themes.js';
import {App} from './App';

const font = '"Red Hat Text", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

const plainTheme = defineTheme({
  name: 'plain',
  extends: themes.neutral,
  typography: {
    scale: {base: 15, ratio: 1.18},
    body: {family: font},
    heading: {family: font, weights: {1: 'medium', 2: 'medium', 3: 'medium'}},
    code: {family: font},
  },
  tokens: {
    '--color-background-body': '#FBFBF9',
    '--color-background-surface': '#FBFBF9',
    '--color-background-card': '#FBFBF9',
    '--color-background-muted': '#F2F1ED',
    '--color-border': '#E2E0DA',
    '--color-border-emphasized': '#C8C5BD',
    '--color-text-primary': '#1A1A1A',
    '--color-text-secondary': '#525252',
    '--color-text-accent': '#0B4F9C',
    '--color-accent': '#0B4F9C',
  },
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Theme theme={plainTheme} mode="light">
      <App />
    </Theme>
  </StrictMode>,
);
