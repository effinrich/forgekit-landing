import { Box, Container, Heading, Link, Text, VStack } from '@chakra-ui/react'
import { Header, Footer, Logo } from '@forgekit-landing/ui'
import { Seo } from '../../seo/Seo'
import { openExternal } from '../../lib/externalNav'
import { siteNavLinks, siteFooterColumns, siteSocialLinksMeta } from '../../data/siteFooter'
import { TwitterIcon, GitHubIcon, DiscordIcon } from '../../components/SocialIcons'
import { GH_UI, UI_KIT_DOCS } from '../../seo/site'

const ISSUES_URL = `${GH_UI}/issues`

export function Roadmap() {
  return (
    <Box bg="slate.950" minH="100vh">
      <Seo
        title="Roadmap"
        description="What's shipped, what's in progress, and where to weigh in on ForgeKit's direction."
        path="/roadmap"
      />
      <Header
        links={siteNavLinks}
        ctaText="Open forgekit-ui"
        onCtaClick={() => {
          openExternal(UI_KIT_DOCS)
        }}
      />

      <Container maxW="container.md" py={{ base: 16, md: 24 }} px={6}>
        <VStack spacing={8} align="stretch">
          <VStack spacing={3} align="flex-start">
            <Heading as="h1" fontSize={{ base: '3xl', md: '4xl' }} color="white">
              Roadmap
            </Heading>
            <Text color="gray.400" fontSize="lg">
              This page won&apos;t promise features that aren&apos;t built yet. Here&apos;s what&apos;s actually
              shipped versus in progress.
            </Text>
          </VStack>

          <Box borderWidth="1px" borderColor="brand.600" borderRadius="xl" p={6} bg="whiteAlpha.50">
            <Heading as="h2" fontSize="lg" color="white" mb={3}>
              Shipped: forgekit-ui
            </Heading>
            <Text color="gray.400">
              Live kit at ui.forgekit.cloud — 85 components, Theme Builder, Storybook, CLI, and MCP tooling. Install
              from npm as forgekit-ui.
            </Text>
          </Box>

          <Box borderWidth="1px" borderColor="teal.800" borderRadius="xl" p={6} bg="whiteAlpha.50">
            <Heading as="h2" fontSize="lg" color="white" mb={3}>
              Shipped: agent tooling and MCP servers
            </Heading>
            <Text color="gray.400">
              Agent harness, FSD skill, and MCP servers (Storybook, Figma, Radix) are on npm. Storybook MCP release
              history is on the <Link href="/changelog" color="teal.300">changelog</Link>.
            </Text>
          </Box>

          <Box borderWidth="1px" borderColor="whiteAlpha.200" borderRadius="xl" p={6} bg="whiteAlpha.50">
            <Heading as="h2" fontSize="lg" color="white" mb={3}>
              In progress: the broader ForgeKit generator
            </Heading>
            <Text color="gray.400">
              Nx / app scaffolding that wires the kit, Storybook, and deploy patterns together is still rolling out.
              No fixed dates; this section updates as pieces actually ship.
            </Text>
          </Box>

          <VStack align="flex-start" spacing={2} pt={4}>
            <Text color="gray.400">Want to weigh in or track specific work?</Text>
            <Link href={ISSUES_URL} isExternal color="teal.300">
              Open an issue or check existing ones on GitHub →
            </Link>
          </VStack>
        </VStack>
      </Container>

      <Footer
        logo={<Logo size="md" />}
        tagline="ForgeKit and forgekit-storybook-mcp — MIT open source. Figma to components, Storybook to truth."
        columns={siteFooterColumns}
        socialLinks={[
          { icon: <TwitterIcon />, ...siteSocialLinksMeta[0] },
          { icon: <GitHubIcon />, ...siteSocialLinksMeta[1] },
          { icon: <DiscordIcon />, ...siteSocialLinksMeta[2] },
        ]}
      />
    </Box>
  )
}
