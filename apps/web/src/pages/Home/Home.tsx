import {
  Box,
  Button,
  Container,
  Heading,
  HStack,
  Link,
  SimpleGrid,
  Text,
  VStack,
} from '@chakra-ui/react'
import {
  Header,
  Hero,
  Features,
  CTA,
  Footer,
  Logo,
} from '@forgekit-landing/ui'
import { Seo, homeJsonLd } from '../../seo/Seo'
import {
  GH_UI,
  NPM_UI,
  UI_KIT_DOCS,
  UI_KIT_STORYBOOK,
} from '../../seo/site'
import { openExternal } from '../../lib/externalNav'

const LayersIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
  </svg>
)

const CodeIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="16,18 22,12 16,6" />
    <polyline points="8,6 2,12 8,18" />
  </svg>
)

const HarnessIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0118.8-4.3M22 12.5a10 10 0 01-18.8 4.2" />
  </svg>
)

const McpIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="7" height="7" rx="1" />
    <rect x="14" y="3" width="7" height="7" rx="1" />
    <rect x="3" y="14" width="7" height="7" rx="1" />
    <rect x="14" y="14" width="7" height="7" rx="1" />
  </svg>
)

const ThemeIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
  </svg>
)

const StorybookIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16.71.243l-.12 2.71a.18.18 0 00.29.15l1.06-.8.9.7a.18.18 0 00.28-.14L19 0l1.86-.07a.5.5 0 01.52.5v22.14a.5.5 0 01-.47.5l-15.13.67a.5.5 0 01-.53-.5V.5a.5.5 0 01.47-.5l11-.24zm-2.87 9.07c0 .47 2.67.24 3.03-.04 0-2.87-1.54-4.37-4.36-4.37-2.82 0-4.4 1.53-4.4 3.83 0 3.98 5.37 4.05 5.37 6.23 0 .62-.29 1-.96 1-.87 0-1.22-.47-1.18-2.07 0-.36-3.1-.48-3.2 0-.26 3.34 1.83 4.32 4.42 4.32 2.5 0 4.46-1.33 4.46-3.74 0-4.27-5.46-4.16-5.46-6.27 0-.85.57-1 1.01-1 .48 0 1.12.1 1.08 2.06z" />
  </svg>
)

const TwitterIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
)

const GitHubIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
)

const DiscordIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
  </svg>
)

const features = [
  {
    icon: <LayersIcon />,
    title: 'ForgeKit UI',
    description:
      '85 Ark UI v5 + Panda CSS v2 components, 10 page blocks, dual Obsidian / Alabaster themes, and a CLI. Install forgekit-ui and browse the live kit.',
    accentColor: '#F65A1A',
  },
  {
    icon: <HarnessIcon />,
    title: 'Agent harness',
    description:
      '@forgekit.cloud/agent-harness runs an architect → implementer → QA loop with an exit-code gate, so agent work has a stop condition.',
    accentColor: '#FF7A38',
  },
  {
    icon: <CodeIcon />,
    title: 'FSD skill',
    description:
      'feature-sliced-design-skill gives Cursor, Claude Code, and Codex a closed gate, stop hook, and adopt CLI for FSD codebases.',
    accentColor: '#E04A0F',
  },
  {
    icon: <McpIcon />,
    title: 'MCP servers',
    description:
      'Storybook, Figma tokens, and Radix — separate MCP packages your editor can call. Storybook MCP is one product in the line, not the whole brand.',
    accentColor: '#F65A1A',
  },
  {
    icon: <ThemeIcon />,
    title: 'Tokens and Theme Builder',
    description:
      'Live token editor on the kit site: neutrals, accent, radius, fonts. Export a Panda v2 preset, CSS variables, or DTCG JSON.',
    accentColor: '#FF7A38',
  },
  {
    icon: <StorybookIcon />,
    title: 'Storybook for the kit',
    description:
      'Static Storybook for forgekit-ui ships next to the docs. Use it to inspect stories; use Storybook MCP when you want agents to write them.',
    accentColor: '#E04A0F',
  },
]

const footerColumns = [
  {
    title: 'Product',
    links: [
      { label: 'Features', href: '/#features' },
      { label: 'Open source', href: '/#open-source' },
      { label: 'Changelog', href: '/changelog' },
      { label: 'Roadmap', href: '/roadmap' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Documentation', href: '/docs' },
      { label: 'Packages', href: '/packages' },
      { label: 'forgekit-ui docs', href: UI_KIT_DOCS },
      { label: 'Storybook', href: UI_KIT_STORYBOOK },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '/contact' },
      { label: 'X', href: 'https://x.com/forgekitdev' },
      { label: 'GitHub', href: GH_UI },
    ],
  },
]

const navLinks = [
  { label: 'Features', href: '/#features' },
  { label: 'Packages', href: '/packages' },
  { label: 'Docs', href: '/docs' },
  { label: 'Open source', href: '/#open-source' },
]

export function Home() {
  return (
    <Box bg="slate.950" minH="100vh">
      <Seo
        title="ForgeKit · UI kit and agent tooling"
        description="ForgeKit is the UI kit (forgekit-ui), agent harness and skills, and MCP servers — including Storybook MCP. MIT open source. Live kit at ui.forgekit.cloud."
        path="/"
        jsonLd={homeJsonLd}
      />
      <Header
        links={navLinks}
        ctaText="Open forgekit-ui"
        onCtaClick={() => {
          openExternal(UI_KIT_DOCS)
        }}
      />
      <Hero
        headline="UI kit and agent tooling"
        description="forgekit-ui is the React kit — Ark UI v5, Panda CSS v2, 85 components. Around it: an agent harness, FSD skill, and MCP servers. MIT open source."
        primaryCta="Open forgekit-ui"
        secondaryCta="Storybook"
        onPrimaryClick={() => {
          openExternal(UI_KIT_DOCS)
        }}
        onSecondaryClick={() => {
          openExternal(UI_KIT_STORYBOOK)
        }}
      />

      <Features
        badge="The stack"
        headline="A UI kit, then the agent tools around it"
        highlightedText="UI kit"
        description="Install the kit first. Add harness, skills, and MCP servers when the workflow needs them."
        features={features}
      />

      <Box id="open-source" py={{ base: 16, md: 24 }} scrollMarginTop="80px">
        <Container maxW="container.xl">
          <VStack spacing={{ base: 10, md: 14 }}>
            <VStack spacing={4} textAlign="center" maxW="3xl">
              <Text
                color="brand.400"
                fontWeight="600"
                fontSize="sm"
                textTransform="uppercase"
                letterSpacing="wider"
              >
                Open source
              </Text>
              <Heading
                as="h2"
                fontSize={{ base: '2xl', md: '4xl' }}
                fontWeight="bold"
                color="white"
                lineHeight="tight"
              >
                Start with{' '}
                <Text as="span" color="brand.400">
                  forgekit-ui
                </Text>
              </Heading>
              <Text color="gray.400" fontSize={{ base: 'md', md: 'lg' }}>
                MIT-licensed kit, harness, skills, and MCP servers. Star the repos, file issues, and install from npm.
              </Text>
            </VStack>

            <SimpleGrid columns={{ base: 1, md: 2 }} spacing={8} w="full">
              <Box
                borderWidth="1px"
                borderColor="whiteAlpha.200"
                borderRadius="xl"
                p={{ base: 6, md: 8 }}
                bg="whiteAlpha.50"
                _hover={{ borderColor: 'brand.500', transition: 'border-color 0.2s' }}
              >
                <VStack align="stretch" spacing={4}>
                  <Text fontWeight="700" color="white" fontSize="xl">
                    forgekit-ui
                  </Text>
                  <Text color="gray.400">
                    Live docs, Theme Builder, and Storybook at ui.forgekit.cloud. Package on npm as forgekit-ui.
                  </Text>
                  <HStack spacing={3} flexWrap="wrap">
                    <Button
                      as={Link}
                      href={UI_KIT_DOCS}
                      isExternal
                      colorScheme="orange"
                      size="md"
                    >
                      Live docs
                    </Button>
                    <Button
                      as={Link}
                      href={NPM_UI}
                      isExternal
                      variant="outline"
                      colorScheme="gray"
                      borderColor="whiteAlpha.300"
                      color="white"
                      _hover={{ bg: 'whiteAlpha.100' }}
                      size="md"
                    >
                      npm package
                    </Button>
                  </HStack>
                </VStack>
              </Box>

              <Box
                borderWidth="1px"
                borderColor="whiteAlpha.200"
                borderRadius="xl"
                p={{ base: 6, md: 8 }}
                bg="whiteAlpha.50"
              >
                <VStack align="stretch" spacing={4}>
                  <Text fontWeight="700" color="white" fontSize="xl">
                    Agent tooling
                  </Text>
                  <Text color="gray.400">
                    Harness, FSD skill, spec-stack, and MCP servers (Storybook, Figma, Radix) — each its own package.
                  </Text>
                  <Button
                    as={Link}
                    href="/packages"
                    variant="outline"
                    colorScheme="gray"
                    borderColor="whiteAlpha.300"
                    color="white"
                    _hover={{ bg: 'whiteAlpha.100' }}
                    size="md"
                    alignSelf="flex-start"
                  >
                    Browse packages
                  </Button>
                </VStack>
              </Box>
            </SimpleGrid>
          </VStack>
        </Container>
      </Box>

      <CTA
        headline="Install the kit, then wire agents to it"
        highlightedText="the kit"
        description="Open ui.forgekit.cloud for docs and Storybook, or install forgekit-ui from npm. The rest of the stack is on the packages page."
        primaryCta="Open forgekit-ui"
        secondaryCta="Browse packages"
        onPrimaryClick={() => {
          openExternal(UI_KIT_DOCS)
        }}
        onSecondaryClick={() => {
          window.location.href = '/packages'
        }}
      />

      <Footer
        logo={<Logo size="md" />}
        tagline="ForgeKit — UI kit, agent tooling, MCP servers. MIT open source."
        columns={footerColumns}
        socialLinks={[
          { icon: <TwitterIcon />, href: 'https://x.com/forgekitdev', label: 'X' },
          { icon: <GitHubIcon />, href: GH_UI, label: 'GitHub' },
          { icon: <DiscordIcon />, href: 'https://discord.gg/jqt9EhYe', label: 'Discord' },
        ]}
      />
    </Box>
  )
}
