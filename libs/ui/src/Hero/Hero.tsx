import {
  Box,
  Heading,
  Text,
  VStack,
  HStack,
  Button,
} from '@chakra-ui/react'
import { keyframes } from '@emotion/react'
import { forwardRef } from 'react'
import { Container } from '../Container'
import { Logo } from '../Logo'

export interface HeroProps {
  /** Main headline (product promise — kept secondary to the brand) */
  headline: string
  /** Subheadline / description */
  description: string
  /** Primary CTA text */
  primaryCta: string
  /** Secondary CTA text */
  secondaryCta?: string
  /** Primary CTA click handler */
  onPrimaryClick?: () => void
  /** Secondary CTA click handler */
  onSecondaryClick?: () => void
}

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(18px); }
  to { opacity: 1; transform: translateY(0); }
`

const gridDrift = keyframes`
  from { background-position: 0 0, 0 0; }
  to { background-position: 60px 60px, 60px 60px; }
`

/**
 * Brand-first hero — ForgeKit mark + name dominate; one promise, one line, CTAs.
 */
export const Hero = forwardRef<HTMLDivElement, HeroProps>(
  (
    {
      headline,
      description,
      primaryCta,
      secondaryCta,
      onPrimaryClick,
      onSecondaryClick,
    },
    ref
  ) => {
    const motion = (delay: string) => ({
      animation: `${fadeUp} 0.7s ease-out ${delay} both`,
      '@media (prefers-reduced-motion: reduce)': {
        animation: 'none',
      },
    })

    return (
      <Box
        ref={ref}
        position="relative"
        minH="100vh"
        display="flex"
        alignItems="center"
        overflow="hidden"
        pt={{ base: 24, md: 20 }}
        pb={{ base: 16, md: 20 }}
      >
        <Box
          position="absolute"
          inset={0}
          bg="slate.950"
          _after={{
            content: '""',
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse 70% 55% at 50% 18%, rgba(246, 90, 26, 0.28), transparent 60%), radial-gradient(ellipse 50% 40% at 80% 80%, rgba(246, 90, 26, 0.08), transparent)',
          }}
        />

        <Box
          position="absolute"
          inset={0}
          backgroundImage="linear-gradient(rgba(246, 90, 26, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(246, 90, 26, 0.05) 1px, transparent 1px)"
          backgroundSize="60px 60px"
          opacity={0.55}
          sx={{
            animation: `${gridDrift} 48s linear infinite`,
            '@media (prefers-reduced-motion: reduce)': {
              animation: 'none',
            },
          }}
        />

        <Container size="xl" position="relative" zIndex={1}>
          <VStack spacing={{ base: 7, md: 9 }} textAlign="center" maxW="4xl" mx="auto">
            <Box sx={motion('0.05s')}>
              <Logo variant="icon" size="hero" animated />
            </Box>

            <Heading
              as="h1"
              fontFamily="heading"
              fontSize={{ base: '4xl', sm: '5xl', md: '6xl', lg: '7xl' }}
              fontWeight="700"
              lineHeight="1.02"
              letterSpacing="-0.02em"
              color="white"
              sx={motion('0.15s')}
            >
              Forge
              <Text as="span" color="brand.500">
                Kit
              </Text>
            </Heading>

            <Text
              fontFamily="heading"
              fontSize={{ base: 'xl', md: '2xl' }}
              fontWeight="600"
              color="slate.100"
              letterSpacing="-0.01em"
              maxW="2xl"
              sx={motion('0.25s')}
            >
              {headline}
            </Text>

            <Text
              fontSize={{ base: 'md', md: 'lg' }}
              color="slate.400"
              maxW="xl"
              lineHeight="tall"
              sx={motion('0.35s')}
            >
              {description}
            </Text>

            <HStack
              spacing={4}
              pt={2}
              flexDir={{ base: 'column', sm: 'row' }}
              w={{ base: '100%', sm: 'auto' }}
              sx={motion('0.45s')}
            >
              <Button
                size="lg"
                variant="solid"
                onClick={onPrimaryClick}
                w={{ base: '100%', sm: 'auto' }}
                px={8}
                minH="48px"
              >
                {primaryCta}
              </Button>
              {secondaryCta ? (
                <Button
                  size="lg"
                  variant="ghost"
                  onClick={onSecondaryClick}
                  w={{ base: '100%', sm: 'auto' }}
                  minH="48px"
                >
                  {secondaryCta}
                </Button>
              ) : null}
            </HStack>
          </VStack>
        </Container>
      </Box>
    )
  }
)

Hero.displayName = 'Hero'
