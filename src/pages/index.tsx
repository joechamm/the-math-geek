// src/pages/index.tsx
import type { HeadFC, PageProps } from "gatsby"
import * as React from "react"
import { PageLayout } from "../components/PageLayout"

const IndexPage: React.FC<PageProps> = () => {
  return (
    <PageLayout>
      <div className="container mx-auto px-4 lg:px-0">
        <h1 className="mb-8 text-4xl font-bold lg:text-5xl">
          The Math Geek Blog
        </h1>
        <span className="text-lg">
          This is the home page of the Math Geek Blog.
        </span>
      </div>
    </PageLayout>
  )
}

export default IndexPage

export const Head: HeadFC = () => <title>The Math Geek Home Page</title>
