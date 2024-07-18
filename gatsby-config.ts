/**
 * Configure your Gatsby site with this file.
 *
 * See: https://www.gatsbyjs.com/docs/reference/config-files/gatsby-config/
 */

/**
 * @type {import('gatsby').GatsbyConfig}
 */
import type { GatsbyConfig } from "gatsby";

const config: GatsbyConfig = {
  siteMetadata: {
    title: "The Math Geek",
    description: "An expert mathematics tutor in the Greenville, SC area.",
    author: "Joseph Cunningham",
    siteUrl: "https://www.themathgeek.pro",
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
  },
  graphqlTypegen: true,
  plugins: [
    {
      resolve: "gatsby-theme-portfolio-minimal",
      options: {
        siteUrl: "https://www.themathgeek.pro",
        manifestSettings: {
          favicon: "./content/images/math_geek_icon_015.png",
          siteName: "The Math Geek",
          shortName: "Math Geek",
          startUrl: "/",
          backgroundColor: "#eff5fb",
          themeColor: "#4499d2",
          display: "minimal-ui"
        },
        contentDirectory: "./content",
        blogSettings: {
          entityName: "Article",
          path: "/blog",
          usePathPrefixForArticles: false
        }
      }
    },
    "gatsby-plugin-vanilla-extract",
    "gatsby-plugin-netlify",
  ]
}

export default config;
