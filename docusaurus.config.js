module.exports = {
  title: 'Rosaria Giorgi',
  tagline: 'Mystery Writer',
  url: 'https://www.rosariagiorgi.com',
  baseUrl: '/',
  trailingSlash: false,
  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'warn',
  favicon: 'img/RG.svg',
  organizationName: 'rosariagiorgi',
  projectName: 'rosariagiorgi.com',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  headTags: [
    {
      tagName: 'link',
      attributes: {
        rel: 'stylesheet',
        href: '/assets/css/plugins.min.css',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'preconnect',
        href: 'https://fonts.googleapis.com',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossOrigin: 'anonymous',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Cormorant+SC:wght@300;400;500;600;700&family=Charm:wght@400;700&family=Yantramanav:wght@100;300;400;500;700;900&display=swap',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'icon',
        href: '/img/RG.svg',
      },
    },
  ],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: false,
        blog: {
          routeBasePath: 'blog',
          path: 'blog',
          showReadingTime: true,
          blogSidebarCount: 'ALL',
          authorsMapPath: 'authors.yml',
        },
        sitemap: {
          // keep generated sitemap.xml in the build root
          changefreq: 'weekly',
          priority: 0.5,
          ignorePatterns: [
            // helper pages, not meaningful search targets (micromatch globs)
            '/blog/tags/**',
            '/blog/tags',
            '/blog/authors/**',
            '/blog/authors',
            '/blog/archive',
            '/books/tags/**',
            '/books/tags',
            '/books/authors/**',
            '/books/authors',
            '/books/archive',
          ],
        },
        theme: {
          customCss: ['./src/css/custom.css'],
        },
        gtag: false,
      }),
    ],

    /**
     * Books: a second top-level blog-style collection at /books, with its
     * own sidebar (added below via `plugins`).
     */
  ],

  plugins: [
    [
      '@docusaurus/plugin-content-blog',
      /** @type {import('@docusaurus/plugin-content-blog').Options} */
      ({
        id: 'books',
        routeBasePath: 'books',
        path: './books',
        blogTitle: 'Books | Rosaria Giorgi',
        blogDescription: 'The Less Unkind — a mystery novel by Rosaria Giorgi',
        showReadingTime: false,
        blogSidebarCount: 'ALL',
        blogSidebarTitle: 'Books',
        authorsMapPath: 'authors.yml',
        onUntruncatedBlogPosts: 'ignore',
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {
        defaultMode: 'light',
        disableSwitch: true,
        respectPrefersColorScheme: false,
      },
      footer: {
        style: 'dark',
        links: [],
        copyright: '© Rosaria Giorgi',
      },
    }),
};
