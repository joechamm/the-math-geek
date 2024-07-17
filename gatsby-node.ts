/**
 * Implement Gatsby's Node APIs in this file.
 *
 * See: https://www.gatsbyjs.com/docs/reference/config-files/gatsby-node/
 */

/**
 * @type {import('gatsby').GatsbyNode['createPages']}
 */
import type { GatsbyNode } from "gatsby";

export const onPostBuild: GatsbyNode["onPostBuild"] = ({ reporter }) => {
  reporter.info("Your Gatsby site has been built!");
};
