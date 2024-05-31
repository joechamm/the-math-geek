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
    description: "A blog about math and programming",
    author: "Joseph Cunningham",
    siteUrl: "http://localhost:8000"
  },
  graphqlTypegen: true,
  plugins: [
    "gatsby-theme-portfolio-minimal"
  ]
}

export default config;
