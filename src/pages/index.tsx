import React from 'react'
import {
  HeroSection,
  Page,
  Seo
} from 'gatsby-theme-portfolio-minimal'

export default function IndexPage() {
  return (
    <>
      <Seo
        title="Home"
        useTitleTemplate
        description="The Home Page of The Math Geek"
      />
      <Page useSplashScreenAnimation>
        <HeroSection sectionId="hero" heading="The Math Geek" />
      </Page>
    </>
  );
}
