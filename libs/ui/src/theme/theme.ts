import { extendTheme, type ThemeConfig } from '@chakra-ui/react'
import { colors, fonts, fontSizes, space, radii } from './tokens'

const config: ThemeConfig = {
  initialColorMode: 'dark',
  useSystemColorMode: false,
}

export const theme = extendTheme({
  config,
  colors: {
    brand: colors.primary,
    accent: colors.accent,
    success: colors.success,
    slate: colors.slate,
  },
  fonts,
  fontSizes,
  space,
  radii,
  styles: {
    global: {
      'html, body': {
        bg: 'slate.950',
        color: 'slate.100',
      },
      '::selection': {
        bg: 'brand.500',
        color: 'white',
      },
    },
  },
  components: {
    Button: {
      baseStyle: {
        fontWeight: '600',
        borderRadius: 'md',
      },
      variants: {
        solid: {
          bg: 'brand.500',
          color: 'white',
          _hover: {
            bg: 'brand.400',
            transform: 'translateY(-2px)',
            boxShadow: '0 10px 40px -10px rgba(246, 90, 26, 0.45)',
          },
          _active: {
            bg: 'brand.600',
            transform: 'translateY(0)',
          },
          transition: 'all 0.2s ease',
        },
        accent: {
          bg: 'brand.500',
          color: 'white',
          _hover: {
            bg: 'brand.400',
            transform: 'translateY(-2px)',
            boxShadow: '0 10px 40px -10px rgba(246, 90, 26, 0.45)',
          },
          _active: {
            bg: 'brand.600',
            transform: 'translateY(0)',
          },
          transition: 'all 0.2s ease',
        },
        outline: {
          borderColor: 'brand.500',
          color: 'brand.400',
          _hover: {
            bg: 'brand.500',
            color: 'white',
            transform: 'translateY(-2px)',
          },
          transition: 'all 0.2s ease',
        },
        ghost: {
          color: 'slate.300',
          _hover: {
            bg: 'slate.800',
            color: 'white',
          },
        },
      },
      defaultProps: {
        variant: 'solid',
      },
    },
    Heading: {
      baseStyle: {
        color: 'white',
        fontWeight: '700',
        letterSpacing: '-0.02em',
      },
    },
    Text: {
      baseStyle: {
        color: 'slate.300',
      },
    },
    Link: {
      baseStyle: {
        color: 'brand.400',
        _hover: {
          color: 'brand.300',
          textDecoration: 'none',
        },
      },
    },
    Card: {
      baseStyle: {
        container: {
          bg: 'slate.900',
          borderColor: 'slate.800',
          borderWidth: '1px',
          borderRadius: 'md',
        },
      },
    },
  },
})
