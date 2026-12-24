'use strict';

module.exports = {
  // Every absolute address of the website is built from this value.
  url: 'https://amber.tool.de/',
  name: 'SDD Amber',
  language: 'en',
  locale: 'en_US',
  repository: 'https://github.com/andreashe/agent-plugin-sdd-amber',
  // "dark", "light" or "auto" (follows the system setting of the visitor).
  theme: 'dark',
  menu: [
    { label: 'Home', url: '/' },
    { label: 'Skills', url: '/skills/' },
    { label: 'New project', url: '/new-project/' },
    { label: 'Rebuild', url: '/rebuild/' },
    { label: 'Existing project', url: '/existing-project/' },
    { label: 'Architect', url: '/architect/' },
    { label: 'Review', url: '/review/' },
    { label: 'Integrations', url: '/integrations/' },
  ],
  socialImage: {
    path: 'assets/images/social-preview.png',
    width: 1200,
    height: 630,
    alt: 'SDD Amber logo and the headline "Keep your intent future-proof." beside a mechanical mosquito preserved in amber',
  },
};
