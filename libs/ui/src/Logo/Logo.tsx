import { Box, HStack, Text } from '@chakra-ui/react'
import { keyframes } from '@emotion/react'
import { forwardRef, useId } from 'react'
import { FkCubeMark } from './FkCubeMark'

export interface LogoProps {
  /** Show full wordmark or just icon */
  variant?: 'icon' | 'wordmark'
  /** Size preset — `hero` is a large brand signal next to the home headline */
  size?: 'sm' | 'md' | 'lg' | 'hero'
  /** Soft ember glow + float (defaults on for hero) */
  animated?: boolean
}

type LogoSize = NonNullable<LogoProps['size']>

function logoMetrics(size: LogoSize) {
  switch (size) {
    case 'sm':
      return { icon: 32, fontSize: 'lg' as const, gap: 2 }
    case 'md':
      return { icon: 40, fontSize: 'xl' as const, gap: 2 }
    case 'lg':
      return { icon: 56, fontSize: '2xl' as const, gap: 3 }
    case 'hero':
      return { icon: 128, fontSize: '5xl' as const, gap: 4 }
    default: {
      const _exhaustive: never = size
      return _exhaustive
    }
  }
}

const float = keyframes`
  0%, 100% { transform: translateY(0) rotate(-1.5deg); }
  50% { transform: translateY(-10px) rotate(1.5deg); }
`

const emberPulse = keyframes`
  0%, 100% { opacity: 0.4; transform: scale(1); }
  50% { opacity: 0.8; transform: scale(1.1); }
`

/**
 * ForgeKit mark — isometric FK cube (ember on graphite).
 * `forgekit-logo.jpg` remains as an unused raster fallback only.
 */
export const Logo = forwardRef<HTMLDivElement, LogoProps>(
  ({ variant = 'wordmark', size = 'md', animated = false }, ref) => {
    const uid = useId()
    const titleId = `fk-logo-title-${uid}`
    const descId = `fk-logo-desc-${uid}`
    const { icon: iconSize, fontSize, gap } = logoMetrics(size)
    const isHero = size === 'hero'
    const shouldAnimate = animated || isHero
    const labelled = variant === 'icon'

    const mark = (
      <Box
        position="relative"
        w={`${iconSize}px`}
        h={`${iconSize}px`}
        flexShrink={0}
        lineHeight={0}
        sx={
          shouldAnimate
            ? {
                animation: `${float} 6s ease-in-out infinite`,
                '@media (prefers-reduced-motion: reduce)': {
                  animation: 'none',
                },
              }
            : undefined
        }
      >
        {shouldAnimate ? (
          <Box
            position="absolute"
            inset="-22%"
            borderRadius="full"
            bg="radial-gradient(circle, rgba(246,90,26,0.55) 0%, transparent 68%)"
            pointerEvents="none"
            zIndex={0}
            sx={{
              animation: `${emberPulse} 4s ease-in-out infinite`,
              '@media (prefers-reduced-motion: reduce)': {
                animation: 'none',
                opacity: 0.35,
              },
            }}
          />
        ) : null}
        <Box position="relative" zIndex={1} w="100%" h="100%">
          <FkCubeMark titleId={titleId} descId={descId} labelled={labelled} />
        </Box>
      </Box>
    )

    if (variant === 'icon') {
      return <Box ref={ref}>{mark}</Box>
    }

    return (
      <HStack ref={ref} spacing={gap} align="center">
        {mark}
        <Text
          as="span"
          fontFamily="heading"
          fontSize={fontSize}
          fontWeight="700"
          color="white"
          letterSpacing="-0.02em"
          lineHeight="1"
        >
          Forge
          <Text as="span" color="brand.500">
            Kit
          </Text>
        </Text>
      </HStack>
    )
  }
)

Logo.displayName = 'Logo'
