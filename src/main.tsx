import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import './styles.css';
import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {Theme, defineTheme} from '@astryxdesign/core/theme';
import {ToastViewport} from '@astryxdesign/core/Toast';
import {themes, defaultThemeSlug} from './astryx-themes.js';
import {App} from './App';

// Dark, Material 3 / AI Studio flavour: near-black surfaces, tonal blue primary, Google Sans Flex.
// typography replaces the base config wholesale, so Stone's scale, code font and heading weights are restated.
const sans = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';
const portfolioTheme = defineTheme({
  name: 'portfolio',
  extends: themes[defaultThemeSlug],
  typography: {
    scale: {base: 15, ratio: 1.25},
    body: {family: 'Google Sans Flex', fallbacks: `"Inter", ${sans}`},
    heading: {family: 'Google Sans Flex', fallbacks: `"Inter", ${sans}`, weights: {3: 'medium', 4: 'medium'}},
    code: {family: 'JetBrains Mono', fallbacks: '"SF Mono", Monaco, Consolas, monospace'},
  },
  tokens: {
    '--color-accent': '#A8C7FA',
    '--color-accent-muted': '#A8C7FA1F',
    '--color-text-accent': '#A8C7FA',
    '--color-icon-accent': '#A8C7FA',
    '--color-on-accent': '#062E6F',
    '--color-background-body': '#0E0F10',
    '--color-background-surface': '#0E0F10',
    '--color-background-card': '#1B1C1D',
    '--color-background-muted': '#232426',
    '--color-background-popover': '#232426',
    '--color-border': '#2C2E30',
    '--color-border-emphasized': '#444746',
    '--color-text-primary': '#E3E3E3',
    '--color-text-secondary': '#A9ACB0',
    '--color-icon-primary': '#E3E3E3',
    '--color-icon-secondary': '#A9ACB0',
  },
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Theme theme={portfolioTheme} mode="dark">
      <ToastViewport position="bottomEnd">
        <App />
      </ToastViewport>
    </Theme>
  </StrictMode>,
);
