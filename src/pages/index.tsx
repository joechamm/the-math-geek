// src/pages/index.tsx
import { HeadFC, PageProps, graphql } from "gatsby"
import { getImage } from "gatsby-plugin-image"
import * as React from "react"
import { PageLayout } from "../components/PageLayout"

const IndexPage: React.FC<PageProps<Queries.IndexPageQuery>> = ({ data }) => {
  const image = data.headerImage
    ? getImage(data.headerImage.childImageSharp)
    : null

  return (
    <PageLayout image={image} title="The Math Geek">
      <div className="container mx-auto px-4 lg:px-0">
        <span className="text-lg">
          This is the home page of the Math Geek Blog.
        </span>
      </div>
    </PageLayout>
  )
}

export default IndexPage

export const pageQuery = graphql`
  query IndexPage {
    headerImage: file(relativePath: { eq: "header.png" }) {
      childImageSharp {
        gatsbyImageData(layout: FULL_WIDTH)
      }
    }
  }
`

export const Head: HeadFC = () => <title>The Math Geek Home Page</title>
