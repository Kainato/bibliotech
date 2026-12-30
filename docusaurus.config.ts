import type * as Preset from "@docusaurus/preset-classic";
import type { Config } from "@docusaurus/types";
import { themes as prismThemes } from "prism-react-renderer";

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: "Bibliotech",
  tagline: "Um repositório vivo de conhecimento, projetos e aprendizados",
  favicon: "img/BT.svg",
  stylesheets: [
    {
      href: "https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap",
      type: "text/css",
    },
  ],

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: "https://your-docusaurus-site.example.com",
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: "/",

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: "facebook", // Usually your GitHub org/user name.
  projectName: "docusaurus", // Usually your repo name.

  onBrokenLinks: "throw",

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: "pt-BR",
    locales: ["pt-BR", "en"],
    localeConfigs: {
      "pt-BR": {
        htmlLang: "pt-BR",
      },
      en: {
        htmlLang: "en-US",
      },
    },
  },

  presets: [
    [
      "classic",
      {
        docs: {
          sidebarPath: "./sidebars.ts",
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          // editUrl:
          //   'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ["rss", "atom"],
            xslt: true,
          },
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          // editUrl:
          //   'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
          // Useful options to enforce blogging best practices
          onInlineTags: "warn",
          onInlineAuthors: "warn",
          onUntruncatedBlogPosts: "warn",
        },
        theme: {
          customCss: "./src/css/custom.css",
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // Replace with your project's social card
    image: "img/Kainato_Banner.jpeg",
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: "Bibliotech",
      logo: {
        alt: "Bibliotech",
        src: "/img/BT.svg",
      },
      items: [
        {
          to: "/",
          activeBaseRegex: "^/(?:en/?)?$",
          position: "left",
          label: "Página Inicial",
          // Marca a página inicial apenas em / e /en/, sem ativar em todas as rotas.
        },
        /* Blog */
        {
          to: "/blog",
          position: "left",
          label: "Blog",
        },
        {
          type: "docSidebar",
          sidebarId: "dictionarySidebar",
          position: "left",
          label: "Dicionário",
        },
        /* Bibliotecas */
        {
          type: "docSidebar",
          sidebarId: "developmentSidebar",
          position: "left",
          label: "Dev",
        },
        {
          type: "docSidebar",
          sidebarId: "qaSidebar",
          position: "left",
          label: "QA",
        },
        {
          type: "docSidebar",
          sidebarId: "uiUxSidebar",
          position: "left",
          label: "UI/UX",
        },
        {
          type: "docSidebar",
          sidebarId: "projectManagementSidebar",
          position: "left",
          label: "PM",
        },
        // {to: '/blog', label: 'Blog', position: 'left'},
        // {
        //   href: 'https://github.com/Kainato',
        //   label: 'GitHub',
        //   position: 'right',
        // },
        // {
        //   href: 'https://www.linkedin.com/in/kainato/',
        //   label: 'LinkedIn',
        //   position: 'right',
        // },
        // {
        //   type: 'localeDropdown',
        //   position: 'left',
        // },
      ],
    },
    footer: {
      style: "dark",
      // logo: {
      //   alt: 'BT Logo',
      //   src: 'img/BT.svg',
      //   href: '/',
      //   width: 50,
      //   height: 50,
      // },
      links: [
        {
          title: "Conecte-se Comigo!",
          items: [
            {
              label: "GitHub",
              href: "https://github.com/Kainato",
            },
            {
              label: "LinkedIn",
              href: "https://www.linkedin.com/in/kainato/",
            },
            {
              label: "Portfólio",
              href: "https://kainato.github.io/portfolio",
            },
          ],
        },
        // {
        //   title: 'More',
        //   items: [
        //     {
        //       label: 'Blog',
        //       to: '/blog',
        //     },
        //     {
        //       label: 'GitHub',
        //       href: 'https://github.com/facebook/docusaurus',
        //     },
        //   ],
        // },
      ],
      // copyright: `Copyright © ${new Date().getFullYear()} My Project, Inc. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
