import * as React from 'react'
import {
  AboutSection,
  Page,
  Section,
  Animation,
  Seo
} from 'gatsby-theme-portfolio-minimal'

const AboutPage = () => {
  return (
    <>
      <Seo
        title='About'
        useTitleTemplate
        description='About Page for Joseph Cunningham, The Math Geek'
      />
      <Page useSplashScreenAnimation>
        <Animation type="fadeIn">
          <AboutSection sectionId="about" heading="About Me">
            <Section heading="Education">
              <p>
                I'm a math enthusiast with a Bachelor of Science degree in Pure Mathematics from the <a href="https://www.utexas.edu">University of Texas at Austin</a>, a prestigious institution ranked No. 18 in the world for mathematics by <a href="https://news.utexas.edu/2021/10/27/ut-austin-ranked-best-school-in-texas-and-among-worlds-best/">U.S. News & World Report.</a> My education in pure mathematics, which emphasizes proofs and theorems, has equipped me with a deep understanding of mathematical concepts.
              </p>
            </Section>
            <Section heading="Experience">
              <p>
                I have over 13 years experience working as a math tutor. I have also worked as a software developer, where I developed a strong foundation in programming and software development. I have experience with a variety of programming languages, including Python, JavaScript, and C++.
              </p>
            </Section>
            <Section heading="Skills">
              <p>
                I have a strong foundation in mathematics, including calculus, linear algebra, and differential equations. I also have experience with programming and software development, including web development and graphics programming.
              </p>
            </Section>
          </AboutSection>
        </Animation>
      </Page>
    </>
  )
}

export default AboutPage
