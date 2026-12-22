const isDev = process.env.NODE_ENV !== 'production';
const projects = require('./assets/projects.json');

// the archived first version: lives on old.aleksmalyavko.com, kept out of search (noindex)
const SITE_URL = 'https://old.aleksmalyavko.com';
const SITE_TITLE = 'Aleks Malyavko | Full-Stack & Frontend Engineer · React, Next.js';
const SITE_DESCRIPTION = 'Senior Full-Stack / Frontend Engineer in Warsaw, 8+ years. React, TypeScript, Next.js, Node.js, web performance and Core Web Vitals. Open to remote and B2B.';

process.noDeprecation = true;

module.exports = {
  // deployed to Vercel as a fully static site (npm run generate -> dist/)
  target: 'static',
  ...(!isDev && {
    modern: 'client'
  }),
  head: {
    htmlAttrs: {
      lang: 'en'
    },
    title: SITE_TITLE,
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { hid: 'description', name: 'description', content: SITE_DESCRIPTION },
      { name: 'author', content: 'Aleks Malyavko' },
      { hid: 'robots', name: 'robots', content: 'noindex' },
      { name: 'theme-color', content: '#4cfc33'},
      { name: 'google-site-verification', content: '5xveBIMAKbrs8XryW38TaiRi53IVyyAJXyUk7h43xt8'},
      { name: 'yandex-verification', content: '415d9e03474cd958'}
    ],
    link: [
      { hid: 'canonical', rel: 'canonical', href: SITE_URL + '/' },
      { rel: 'icon', type: 'image/x-icon', href: SITE_URL + '/favicon.ico' },
      { rel: 'icon', type: 'image/png', href: SITE_URL + '/images/icon.png' },
      { rel: 'apple-touch-icon', href: SITE_URL + '/images/icon.png' },
      { rel: 'shortcut icon', type: 'image/png', href: SITE_URL + '/images/icon.png' }
    ],
    noscript: [{ innerHTML: 'This website requires JavaScript.' }],
    __dangerouslyDisableSanitizers: ['script'],
    script: [
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'ProfilePage',
          'mainEntity': {
            '@type': 'Person',
            'name': 'Aleks Malyavko',
            'jobTitle': 'Senior Full-Stack / Frontend Engineer',
            'description': SITE_DESCRIPTION,
            'url': SITE_URL,
            'image': SITE_URL + '/images/me.jpg',
            'email': 'mailto:aleksmalyavko@gmail.com',
            'address': {
              '@type': 'PostalAddress',
              'addressLocality': 'Warsaw',
              'addressCountry': 'PL'
            },
            'alumniOf': {
              '@type': 'CollegeOrUniversity',
              'name': 'Belarusian State Economic University'
            },
            'knowsLanguage': ['English', 'Polish'],
            'knowsAbout': [
              'React', 'TypeScript', 'JavaScript', 'Next.js', 'Node.js',
              'PostgreSQL', 'MongoDB', 'Web Performance', 'Core Web Vitals',
              'Web Accessibility', 'Technical SEO', 'Shopify', 'Cloudflare Workers'
            ],
            'sameAs': [
              'https://www.linkedin.com/in/aleks-malyavko-8b745b1ab/',
              'https://github.com/alekseymalyavko'
            ]
          }
        })
      }
    ]
  },
  meta: {
    name: SITE_TITLE,
    description: SITE_DESCRIPTION,
    author: 'Aleks Malyavko',
    lang: 'en',
    ogType: 'profile',
    ogSiteName: 'Aleks Malyavko',
    ogTitle: SITE_TITLE,
    ogDescription: SITE_DESCRIPTION,
    ogHost: SITE_URL,
    ogUrl: SITE_URL + '/',
    ogImage: {
      path: '/images/me.jpg',
      width: 1234,
      height: 1399,
      type: 'image/jpeg'
    },
    twitterCard: 'summary'
  },
  generate: {
    // prerender every project page so search engines get real HTML
    routes: projects.map(project => `/portfolio/${project.title}`)
  },
  env: {
    SITE_URL
  },
  rootDir: __dirname,
  manifest: {
    name: 'Aleks Malyavko · Full-Stack Engineer',
    short_name: 'Aleks Malyavko',
    icons: [
      {
        'src': SITE_URL + '/images/icon-512.png',
        'sizes': '512x512',
        'type': 'image/png'
      },
      {
        'src': SITE_URL + '/images/icon-192.png',
        'sizes': '192x192',
        'type': 'image/png'
      },
      {
        'src': SITE_URL + '/images/icon-64.png',
        'sizes': '64x64',
        'type': 'image/png'
      }
    ],
    start_url: '/',
    display: 'standalone',
    background_color: '#000a14',
    theme_color: '#4cfc33'
  },
  loading: { color: 'var(--active)', height: '3px', throttle: 0 },
  css: [
    'assets/main.css'
  ],
  plugins: [
    { 
      src: '~/plugins',
      mode: 'client'
    }
  ],
  modules: [
    [
      '@naumstory/nuxtjs-yandex-metrika',
      {
        id: '89695337',
        webvisor: true,
        clickmap:true,
        trackLinks:true,
        accurateTrackBounce:true
      }
    ]
  ],
  buildModules: [
    '@nuxtjs/pwa',
    '@nuxtjs/google-gtag'
  ],
  pwa: {
    // manifest icons are listed explicitly above, no need to generate them
    icon: false
  },
  'google-gtag': {
    id: 'G-0KLWF2BSH5'
  },
  build: {
    loaders: {
      // sass-loader 10 (last webpack 4 compatible) still uses the legacy Sass JS API
      scss: { sassOptions: { silenceDeprecations: ['legacy-js-api'] } }
    },
    optimizeCss: false,
    filenames: {
      app: ({ isDev }) => isDev ? '[name].js' : 'js/[contenthash].js',
      chunk: ({ isDev }) => isDev ? '[name].js' : 'js/[contenthash].js',
      css: ({ isDev }) => isDev ? '[name].css' : 'css/[contenthash].css',
      img: ({ isDev }) => isDev ? '[path][name].[ext]' : 'img/[contenthash:7].[ext]',
      font: ({ isDev }) => isDev ? '[path][name].[ext]' : 'fonts/[contenthash:7].[ext]',
      video: ({ isDev }) => isDev ? '[path][name].[ext]' : 'videos/[contenthash:7].[ext]'
    },
    ...(!isDev && {
      html: {
        minify: {
          collapseBooleanAttributes: true,
          decodeEntities: true,
          minifyCSS: true,
          minifyJS: true,
          processConditionalComments: true,
          removeEmptyAttributes: true,
          removeRedundantAttributes: true,
          trimCustomFragments: true,
          useShortDoctype: true
        }
      }
    }),
    splitChunks: {
      layouts: true,
      pages: true,
      commons: true
    },
    optimization: {
      minimize: !isDev
    },
   transpile: ['vue-agile'],
    extend (config, { isDev, isClient }) {
      if (isDev && isClient) {
        config.module.rules.push({
          enforce: 'pre',
          test: /\.(js|vue)$/,
          loader: 'eslint-loader',
          exclude: /(node_modules)/
        })
      }
    }
  }
}