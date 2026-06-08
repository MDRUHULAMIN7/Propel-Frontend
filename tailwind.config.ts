// Tailwind v4 is CSS-first — config is minimal
// Design tokens live in globals.css @theme block
import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  darkMode: 'class',
};

export default config;
