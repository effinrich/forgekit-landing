// Forge brand tokens — aligned to apps/web/DESIGN.md (ember on graphite)

export const colors = {
  // Primary: ember orange ignition
  primary: {
    50: '#FFF4ED',
    100: '#FFE4D4',
    200: '#FFC4A8',
    300: '#FF9A6B',
    400: '#FF7A38', // primary-hover
    500: '#F65A1A', // colors.primary
    600: '#E04A0F',
    700: '#C03D0C',
    800: '#9A310E',
    900: '#7A2A10',
    950: '#3D1408',
  },
  // Accent: same family (single brand accent — no dual purple/orange system)
  accent: {
    50: '#FFF4ED',
    100: '#FFE4D4',
    200: '#FFC4A8',
    300: '#FF9A6B',
    400: '#FF7A38',
    500: '#F65A1A',
    600: '#E04A0F',
    700: '#C03D0C',
    800: '#9A310E',
    900: '#7A2A10',
  },
  // Success
  success: {
    50: '#f0fdfa',
    100: '#ccfbf1',
    200: '#99f6e4',
    300: '#5eead4',
    400: '#2dd4bf',
    500: '#4FB477',
    600: '#0d9488',
    700: '#0f766e',
    800: '#115e59',
    900: '#134e4a',
  },
  // Graphite / slate surfaces
  slate: {
    50: '#f8fafc',
    100: '#F2F2F3',
    200: '#e2e8f0',
    300: '#cbd5e1',
    400: '#8B8B92',
    500: '#64748b',
    600: '#475569',
    700: '#334155',
    800: '#26262A',
    900: '#131315',
    950: '#0B0B0C',
  },
  gradient: {
    primary: 'linear-gradient(135deg, #FF7A38 0%, #F65A1A 100%)',
    accent: 'linear-gradient(135deg, #FF7A38 0%, #E04A0F 100%)',
    dark: 'linear-gradient(135deg, #1B1B1E 0%, #0B0B0C 100%)',
    hero: 'linear-gradient(135deg, #3D1408 0%, #1B1B1E 50%, #0B0B0C 100%)',
    mesh: 'radial-gradient(at 40% 20%, #F65A1A 0px, transparent 50%), radial-gradient(at 80% 0%, #FF7A38 0px, transparent 50%), radial-gradient(at 0% 50%, #4FB477 0px, transparent 50%)',
  },
}

export const fonts = {
  heading: '"Space Grotesk", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  body: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif',
  mono: '"JetBrains Mono", "Fira Code", Consolas, monospace',
}

export const fontSizes = {
  xs: '0.75rem',
  sm: '0.875rem',
  md: '1rem',
  lg: '1.125rem',
  xl: '1.25rem',
  '2xl': '1.5rem',
  '3xl': '1.875rem',
  '4xl': '2.25rem',
}

export const space = {
  1: '0.25rem',
  2: '0.5rem',
  3: '0.75rem',
  4: '1rem',
  5: '1.25rem',
  6: '1.5rem',
  8: '2rem',
  10: '2.5rem',
  12: '3rem',
  16: '4rem',
}

export const radii = {
  none: '0',
  sm: '0.125rem',
  md: '0.25rem',
  lg: '0.5rem',
  xl: '0.5rem',
  full: '9999px',
}
