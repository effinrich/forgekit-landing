import {
  Box,
  HStack,
  Link,
  Button,
} from '@chakra-ui/react'
import { forwardRef } from 'react'
import { Container } from '../Container'
import { Logo } from '../Logo'

export interface HeaderProps {
  /** Navigation links */
  links?: Array<{ label: string; href: string }>
  /** CTA button text */
  ctaText?: string
  /** CTA click handler */
  onCtaClick?: () => void
}

/**
 * Fixed header with logo and navigation
 */
export const Header = forwardRef<HTMLDivElement, HeaderProps>(
  ({ links = [], ctaText = 'Get Started', onCtaClick }, ref) => {
    return (
      <Box
        ref={ref}
        as="header"
        position="fixed"
        top={0}
        left={0}
        right={0}
        zIndex={100}
        bg="rgba(11, 11, 12, 0.85)"
        backdropFilter="blur(12px)"
        borderBottom="1px solid"
        borderColor="slate.800"
      >
        <Container size="xl">
          <HStack justify="space-between" h="16">
            {/* Logo */}
            <Link href="/" _hover={{ textDecoration: 'none' }}>
              <Logo size="sm" />
            </Link>

            {/* Navigation */}
            <HStack spacing={2} display={{ base: 'none', md: 'flex' }}>
              {links.map((link, index) => {
                const external = /^https?:\/\//i.test(link.href)
                return (
                  <Link
                    key={index}
                    href={link.href}
                    isExternal={external}
                    color="slate.400"
                    fontSize="sm"
                    fontWeight="500"
                    display="inline-flex"
                    alignItems="center"
                    minH="44px"
                    px={3}
                    _hover={{ color: 'white' }}
                    _focusVisible={{
                      color: 'white',
                      outline: '2px solid',
                      outlineColor: 'brand.400',
                      outlineOffset: '2px',
                    }}
                    transitionProperty="color"
                    transitionDuration="0.2s"
                  >
                    {link.label}
                  </Link>
                )
              })}
            </HStack>

            {/* CTA */}
            <Button size="md" variant="solid" onClick={onCtaClick} minH="44px">
              {ctaText}
            </Button>
          </HStack>
        </Container>
      </Box>
    )
  }
)

Header.displayName = 'Header'
