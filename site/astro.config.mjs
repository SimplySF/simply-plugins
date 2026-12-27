import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';
import { remarkBaseLinks } from './plugins/remark-base-links.mjs';

// Matches the repo's actual current name/Pages URL (SimplySF/simply-plugins) —
// this site moved here with the plugin packages in the simply-node/simply-plugins
// split (see docs/design/0026), and the Pages hosting URL is tied to this repo's name.
const base = '/simply-plugins';

export default defineConfig({
  site: 'https://simplysf.github.io',
  base,
  // A plugin page that grew into its own section (see SECTIONED_PLUGINS in
  // scripts/sync-command-reference.mjs) keeps its old URL working. Astro adds `base` to the old
  // path but not to the destination.
  redirects: {
    '/plugins/simply-document': `${base}/document/`,
  },
  markdown: {
    remarkPlugins: [remarkBaseLinks(base)],
  },
  integrations: [
    starlight({
      customCss: ['./src/styles/custom.css'],
      title: 'Simply',
      description:
        'Salesforce CLI plugins by SimplySF for Apex, communities, data, documentation, Flows, packages, permissions, projects, schema, settings, and SObjects — plus simply-cicd for CI/CD pipelines.',
      logo: {
        light: './src/assets/logo-icon.png',
        dark: './src/assets/logo-icon-dark.png',
        alt: 'Simply SF logo',
      },
      favicon: '/favicon.png',
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/SimplySF/simply-plugins' }],
      editLink: {
        baseUrl: 'https://github.com/SimplySF/simply-plugins/edit/main/site/',
      },
      sidebar: [
        { label: 'Get Started', slug: 'getting-started' },
        {
          label: 'Plugins',
          items: [
            { label: 'Overview', slug: 'plugins' },
            { label: 'AEP', slug: 'plugins/simply-aep' },
            { label: 'Analytics', slug: 'plugins/simply-analytics' },
            { label: 'Apex', slug: 'plugins/simply-apex' },
            { label: 'Community', slug: 'plugins/simply-community' },
            { label: 'Data', slug: 'plugins/simply-data' },
            {
              label: 'Document',
              collapsed: true,
              items: [
                { label: 'Overview', slug: 'document' },
                { label: 'Guides', items: [{ autogenerate: { directory: 'document/guides' } }] },
                { label: 'Reference', items: [{ autogenerate: { directory: 'document/reference' } }] },
              ],
            },
            { label: 'Flow', slug: 'plugins/simply-flow' },
            { label: 'Org', slug: 'plugins/simply-org' },
            { label: 'Package', slug: 'plugins/simply-package' },
            { label: 'Permissions', slug: 'plugins/simply-permissions' },
            { label: 'Project', slug: 'plugins/simply-project' },
            { label: 'Schema', slug: 'plugins/simply-schema' },
            { label: 'Settings', slug: 'plugins/simply-settings' },
            { label: 'SObject', slug: 'plugins/simply-sobject' },
            { label: 'All Commands (simply)', slug: 'plugins/simply' },
          ],
        },
        { label: 'MCP Server', slug: 'mcp-server' },
        {
          label: 'simply-cicd',
          collapsed: true,
          items: [
            { label: 'Overview', slug: 'cicd' },
            { label: 'Concepts', items: [{ autogenerate: { directory: 'cicd/concepts' } }] },
            { label: 'Guides', items: [{ autogenerate: { directory: 'cicd/guides' } }] },
            { label: 'Command Reference', items: [{ autogenerate: { directory: 'cicd/reference' } }] },
          ],
        },
      ],
    }),
  ],
});
