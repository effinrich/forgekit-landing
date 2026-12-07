/**
 * Canonical links for ForgeKit-related npm packages.
 * npm registry is source of truth for repository URLs when in doubt.
 *
 * GitHub URLs are registry `repository.url` / `homepage` unless noted:
 * - forgekit-storybook-mcp: site-canonical the-single-gentlemans-club
 *   (registry also lists effinrich/storybook-mcp; both resolve).
 * - forgekit-figma-mcp: live repo forgekit-figma-mcp (registry still
 *   points at the retired chakra-figma-mcp name, which 404s).
 *
 * Docs: see /docs/DEPLOY_DOCS_FORGEKIT_CLOUD.md and /docs/REPO_CONSOLIDATION_AND_NAMING.md
 */
import { DOCS_STORYBOOK_MCP } from '../seo/site'

export { DOCS_STORYBOOK_MCP }
export type PackageDocTier = 'mintlify-in-repo' | 'readme' | 'readme-only'

/** How the tool integrates — avoids mistaking packages for duplicates */
export type PackageIntegration =
  | 'ui-kit'
  | 'agent-harness'
  | 'agent-skill'
  | 'mcp-server'
  | 'nx-plugin'
  | 'node-cli'

export interface ForgekitPackageMeta {
  npmName: string
  title: string
  integration: PackageIntegration
  /** Short label for UI */
  integrationLabel: string
  audience: string
  description: string
  npmUrl: string
  githubUrl: string
  docsUrl: string
  docsLabel: string
  docTier: PackageDocTier
  lastPublishedNote?: string
}

export const FORGEKIT_PACKAGES: ForgekitPackageMeta[] = [
  {
    npmName: 'forgekit-ui',
    title: 'ForgeKit UI',
    integration: 'ui-kit',
    integrationLabel: 'UI kit · Ark UI v5 + Panda CSS v2 · CLI: forgekit, forgekit-ui',
    audience: 'React apps that want an accessible component kit without a CSS-in-JS runtime',
    description:
      'Flagship kit: 85 Ark UI + Panda components, 10 open-code page blocks (including AI interfaces), dual semantic themes, registry.json, CLI scaffolding, and native MCP tooling. The components and tokens — not a Storybook generator.',
    npmUrl: 'https://www.npmjs.com/package/forgekit-ui',
    githubUrl: 'https://github.com/effinrich/forgekit-ui',
    docsUrl: 'https://ui.forgekit.cloud/',
    docsLabel: 'Live kit',
    docTier: 'readme',
    lastPublishedNote: 'Latest 0.1.5 · published 4 days ago',
  },
  {
    npmName: '@forgekit.cloud/agent-harness',
    title: 'Agent Harness',
    integration: 'agent-harness',
    integrationLabel: 'Agent loop · bin: agent-harness',
    audience: 'Teams running Claude Code / Cursor implementer loops with a CI quality gate',
    description:
      'Architect → implementer → QA loop with an exit-code gate and a CI guard against loosening that gate. Scoped as @forgekit.cloud/agent-harness.',
    npmUrl: 'https://www.npmjs.com/package/@forgekit.cloud/agent-harness',
    githubUrl: 'https://github.com/effinrich/agent-harness',
    docsUrl: 'https://github.com/effinrich/agent-harness#readme',
    docsLabel: 'README',
    docTier: 'readme',
    lastPublishedNote: 'Latest 0.1.0 · published 4 days ago',
  },
  {
    npmName: 'feature-sliced-design-skill',
    title: 'Feature-Sliced Design skill',
    integration: 'agent-skill',
    integrationLabel: 'Agent skill · CLI: fsd-adopt',
    audience: 'Cursor, Claude Code, and Codex agents working in Feature-Sliced Design codebases',
    description:
      'FSD agent skills with a closed gate, stop hook, shell guard, and project adopt CLI. Architecture skill — not a UI kit and not an MCP server.',
    npmUrl: 'https://www.npmjs.com/package/feature-sliced-design-skill',
    githubUrl: 'https://github.com/effinrich/feature-sliced-design-skill',
    docsUrl: 'https://github.com/effinrich/feature-sliced-design-skill#readme',
    docsLabel: 'README',
    docTier: 'readme',
    lastPublishedNote: 'Latest 0.1.0 · published 6 days ago',
  },
  {
    npmName: 'spec-stack',
    title: 'spec-stack',
    integration: 'node-cli',
    integrationLabel: 'Node CLI · bin: spec-stack',
    audience: 'Multi-agent spec-driven development (Claude Code + Codex plugins)',
    description:
      'Unscoped but ForgeKit-adjacent: bootstrap CLI for spec-workflow mechanical gates, ultrawork parallel dispatch, ultraqa cycling, and TDD. One command installs the Claude Code and Codex plugins.',
    npmUrl: 'https://www.npmjs.com/package/spec-stack',
    githubUrl: 'https://github.com/effinrich/spec-stack',
    docsUrl: 'https://github.com/effinrich/spec-stack#readme',
    docsLabel: 'README',
    docTier: 'readme',
    lastPublishedNote: 'Latest 0.12.3 · published 22 days ago',
  },
  {
    npmName: 'forgekit-storybook-mcp',
    title: 'Storybook MCP',
    integration: 'mcp-server',
    integrationLabel: 'MCP server (stdio) · CLI: forgekit-storybook-mcp, storybook-mcp',
    audience: 'Cursor, Claude Desktop, Windsurf, any MCP-capable editor',
    description:
      'Model Context Protocol server for Storybook: generate and sync stories, tests, MDX, Figma Code Connect, health checks, and file watching. Uses stdio JSON-RPC with your IDE — not an Nx plugin. The working guide lives in the repository README.',
    npmUrl: 'https://www.npmjs.com/package/forgekit-storybook-mcp',
    githubUrl: 'https://github.com/the-single-gentlemans-club/storybook-mcp',
    docsUrl: DOCS_STORYBOOK_MCP,
    docsLabel: 'README (full guide)',
    docTier: 'readme',
    lastPublishedNote: 'Latest 1.4.0 · published ~7 months ago',
  },
  {
    npmName: 'forgekit-radix-mcp',
    title: 'Radix MCP',
    integration: 'mcp-server',
    integrationLabel: 'MCP server (stdio) · CLI: forgekit-radix-mcp, radix-mcp',
    audience: 'Agents generating Radix UI primitives that must match ARIA contracts',
    description:
      'Exposes Radix Primitives APIs and accessibility contracts so coding agents stop inventing props. Companion to Storybook MCP — not a Storybook story generator.',
    npmUrl: 'https://www.npmjs.com/package/forgekit-radix-mcp',
    githubUrl: 'https://github.com/effinrich/forgekit-radix-mcp',
    docsUrl: 'https://github.com/effinrich/forgekit-radix-mcp#readme',
    docsLabel: 'README',
    docTier: 'readme',
    lastPublishedNote: 'Latest 0.1.0 · published ~6 months ago',
  },
  {
    npmName: 'forgekit-figma-mcp',
    title: 'Figma MCP (design tokens)',
    integration: 'mcp-server',
    integrationLabel: 'MCP server (stdio) · token sync into code',
    audience: 'Teams syncing Figma variables into Chakra, Tailwind, or doc pipelines',
    description:
      'Separate MCP: pulls Figma design tokens into your repo — not Storybook story generation. Pair with Storybook MCP when you want both token fidelity and component stories. npm still lists a legacy repository name; the live GitHub repo is forgekit-figma-mcp.',
    npmUrl: 'https://www.npmjs.com/package/forgekit-figma-mcp',
    githubUrl: 'https://github.com/effinrich/forgekit-figma-mcp',
    docsUrl: 'https://github.com/effinrich/forgekit-figma-mcp#readme',
    docsLabel: 'README',
    docTier: 'readme-only',
    lastPublishedNote:
      'Latest 0.1.0 · published ~10 months ago — aging; README is the source of truth.',
  },
  {
    npmName: '@effinrich/figma-drift',
    title: 'Figma Drift',
    integration: 'node-cli',
    integrationLabel: 'Node CLI + MCP · bin: figma-drift, figma-drift-mcp',
    audience: 'Teams keeping React components aligned with Figma',
    description:
      'Bidirectional drift detection and sync between React components and Figma design systems. Use @effinrich/figma-drift — not the older @forgekitdev/figma-drift duplicate.',
    npmUrl: 'https://www.npmjs.com/package/@effinrich/figma-drift',
    githubUrl: 'https://github.com/effinrich/figma-drift',
    docsUrl: 'https://github.com/effinrich/figma-drift#readme',
    docsLabel: 'README',
    docTier: 'readme',
    lastPublishedNote: 'Latest 0.2.2 · published ~7 months ago',
  },
  {
    npmName: '@effinrich/forgekit-nx-storybook',
    title: 'ForgeKit Nx Storybook',
    integration: 'nx-plugin',
    integrationLabel: 'Nx plugin · generators & executors',
    audience: 'Nx workspaces with @nx/storybook',
    description:
      'Nx-native integration: generators and executors for stories, interaction tests, Playwright component tests, and a11y audits. Not an MCP — runs inside Nx graphs and `project.json`. npm points at effinrich/forgekit; consolidate duplicate sources into that repo before archiving other namespaces.',
    npmUrl: 'https://www.npmjs.com/package/@effinrich/forgekit-nx-storybook',
    githubUrl: 'https://github.com/effinrich/forgekit',
    docsUrl: 'https://github.com/effinrich/forgekit#readme',
    docsLabel: 'Monorepo README',
    docTier: 'readme',
    lastPublishedNote: 'Latest 1.0.0 · published ~8 months ago',
  },
  {
    npmName: '@effinrich/forgekit-storybook-plugin',
    title: 'ForgeKit Storybook plugin',
    integration: 'node-cli',
    integrationLabel: 'Node CLI · bin: forgekit-storybook-plugin',
    audience: 'Non-Nx repos or custom scripts (no Nx project graph)',
    description:
      'Standalone CLI for the same class of automation as the Nx plugin — story/tests/a11y generation from component analysis — but delivered as a Node binary, not Nx executors. Choose this or the Nx plugin for the same repo, not both as parallel sources of truth.',
    npmUrl: 'https://www.npmjs.com/package/@effinrich/forgekit-storybook-plugin',
    githubUrl: 'https://github.com/effinrich/forgekit-storybook-plugin',
    docsUrl: 'https://github.com/effinrich/forgekit-storybook-plugin#readme',
    docsLabel: 'README',
    docTier: 'readme-only',
    lastPublishedNote: 'Latest 2.1.2 · published ~8 months ago',
  },
  {
    npmName: '@nx-oxc/nx',
    title: 'Nx Oxc',
    integration: 'nx-plugin',
    integrationLabel: 'Nx plugin · oxlint & oxfmt',
    audience: 'Nx workspaces adopting the Oxc toolchain',
    description:
      'Early (0.0.1) but branded Nx plugin for oxlint and oxfmt — fast linting and formatting with the Oxc toolchain. Not a Storybook or UI-kit package.',
    npmUrl: 'https://www.npmjs.com/package/@nx-oxc/nx',
    githubUrl: 'https://github.com/effinrich/nx-oxc',
    docsUrl: 'https://github.com/effinrich/nx-oxc/tree/master/packages/nx-oxc#readme',
    docsLabel: 'Package README',
    docTier: 'readme-only',
    lastPublishedNote: 'Latest 0.0.1 · published ~4 months ago — early release.',
  },
]
