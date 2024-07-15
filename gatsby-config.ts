/**
 * Configure your Gatsby site with this file.
 *
 * See: https://www.gatsbyjs.com/docs/reference/config-files/gatsby-config/
 */

/**
 * @type {import('gatsby').GatsbyConfig}
 */
import type { GatsbyConfig } from "gatsby";

// require("dotenv").config({ path: `.env.${process.env.NODE_ENV}` });

const config: GatsbyConfig = {
  siteMetadata: {
    title: "The Math Geek",
    description: "A blog about math and programming",
    author: "Joseph Cunningham",
    siteUrl: "http://localhost:8000"
  },
  graphqlTypegen: true,
  plugins: [
    {
      resolve: "gatsby-theme-portfolio-minimal",
      options: {
        siteUrl: "http://localhost:8000",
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
    "gatsby-plugin-vanilla-extract"
  ]
}

export default config;

// require("dotenv").config({
//   path: `.env.${process.env.NODE_ENV}`
// });

// export const siteMetadata = {
//   title: "The Math Geek",
//   description: "A blog about math and programming",
//   author: "Joseph Cunningham",
//   siteUrl: "http://localhost:8000"
// };
// export const graphqlTypegen = true;
// export const plugins = [
//   {
//     resolve: "gatsby-theme-portfolio-minimal",
//     options: {
//       siteUrl: "http://localhost:8000",
//       manifestSettings: {
//         favicon: "./content/images/math_geek_icon_015.png",
//         siteName: "The Math Geek",
//         shortName: "Math Geek",
//         startUrl: "/",
//         backgroundColor: "#eff5fb",
//         themeColor: "#4499d2",
//         display: "minimal-ui"
//       },
//       contentDirectory: "./content",
//       blogSettings: {
//         entityName: "Article",
//         path: "/blog",
//         usePathPrefixForArticles: false
//       }
//     }
//   },
//   "gatsby-plugin-vanilla-extract"
// ];

// require("dotenv").config({
//   path: `.env.${process.env.NODE_ENV}`
// });

// module.exports = {
//   siteMetadata: {
//     title: "The Math Geek",
//     description: "A blog about math and programming",
//     author: "Joseph Cunningham",
//     siteUrl: "http://localhost:8000"
//   },
//   graphqlTypegen: true,
//   plugins: [
//     {
//       resolve: "gatsby-theme-portfolio-minimal",
//       options: {
//         siteUrl: "http://localhost:8000",
//         manifestSettings: {
//           favicon: "./content/images/math_geek_icon_015.png",
//           siteName: "The Math Geek",
//           shortName: "Math Geek",
//           startUrl: "/",
//           backgroundColor: "#eff5fb",
//           themeColor: "#4499d2",
//           display: "minimal-ui"
//         },
//         contentDirectory: "./content",
//         blogSettings: {
//           entityName: "Article",
//           path: "/blog",
//           usePathPrefixForArticles: false
//         }
//       }
//     },
//     "gatsby-plugin-vanilla-extract"
//   ]
// }
