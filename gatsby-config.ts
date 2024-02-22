import type { GatsbyConfig } from 'gatsby';

const config: GatsbyConfig = {
  siteMetadata: {
    title: 'The Math Geek',
    description: 'A blog about math and programming',
    siteUrl: `https://www.themathgeek.pro`,
    navigation: [
      { name: 'About',
        path: '/about' 
      },
      { 
        name: 'Contact',
        path: '/contact'
      } 
    ]
  },
  graphqlTypegen: true,
  plugins: [
    'gatsby-plugin-emotion',
    'gatsby-plugin-image',
    'gatsby-plugin-postcss',
    {
      resolve: 'gatsby-plugin-manifest',
      options: {
        // name: 'The Math Geek',
        // short_name: 'Math Geek',
        // start_url: '/',
        // background_color: '#f7f0eb',
        // theme_color: '#a2466c',
        // display: 'standalone',
        icon: 'src/images/icon.png',
      },
    },
    'gatsby-plugin-mdx',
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
  ]
};

export default config;