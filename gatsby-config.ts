import type { GatsbyConfig } from 'gatsby'

const config: GatsbyConfig = {
  siteMetadata: {
    title: 'The Math Geek',
    description: 'An expert mathematics tutor in the Greenville, SC area.',
    siteUrl: `https://www.themathgeek.pro`,
    siteImage: '/banner.jpg',
    siteLanguage: 'en-us',
    siteKeywords: [
      'math',
      'tutor',
      'education',
      'greenville',
      'south carolina',
    ],
    geo: {
      region: 'US-SC',
      placename: 'Greenville, SC',
      postalCode: '29687',
    },
    author: {
      name: 'Joseph Cunningham',
      email: 'joechamm@outlook.com',
      twitter: '@joechammUTMath',
      linkedin: 'https://www.linkedin.com/in/joseph-cunningham-55800153',
    },
    menuLinks: [
      {
        name: 'About',
        link: '/about',
      },
      {
        name: 'Contact',
        link: '/contact',
      },
      {
        name: 'Blog',
        link: '/blog',
      },
    ],
  },
  graphqlTypegen: true,
  plugins: [
    'gatsby-plugin-emotion',
    'gatsby-plugin-image',
    'gatsby-plugin-postcss',
    {
      resolve: 'gatsby-plugin-manifest',
      options: {
        name: 'The Math Geek',
        short_name: 'MathGeek',
        start_url: '/',
        background_color: '#f7f0eb',
        theme_color: '#a2466c',
        display: 'standalone',
        icon: 'src/images/icon.png',
      },
    },
    'gatsby-plugin-sharp',
    'gatsby-transformer-sharp',
    {
      resolve: 'gatsby-source-filesystem',
      options: {
        name: 'images',
        path: './src/images/',
      },
      __key: 'images',
    },
    {
      resolve: 'gatsby-source-filesystem',
      options: {
        name: 'pages',
        path: './src/pages/',
      },
      __key: 'pages',
    },
    {
      resolve: 'gatsby-source-filesystem',
      options: {
        name: 'blog',
        path: './src/content',
      },
    },
    {
      resolve: 'gatsby-plugin-mdx',
      options: {
        extensions: ['.md', '.mdx'],
        gatsbyRemarkPlugins: [
          'gatsby-remark-images',
          'gatsby-remark-copy-linked-files',
        ],
      },
    },
  ],
}

export default config
