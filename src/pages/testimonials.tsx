import * as React from 'react'
import {
  Page,
  Section,
  Animation,
  Seo,
} from 'gatsby-theme-portfolio-minimal'

import { Link } from 'gatsby-theme-portfolio-minimal/src/components/Link'

const TestimonialsPage = () => {
  return (
    <>
      <Seo
        title='Testimonials'
        useTitleTemplate
        description='Testimonials Page for Joseph Cunningham, The Math Geek'
      />
      <Page useSplashScreenAnimation>
        <Animation type="fadeIn">
            <Section heading="Testimonials">
              <div>
                <p>
                  Here's what some of my previous students have said about my tutoring:
                </p>
                <p>
                  "Very helpful. Helped solidify and relate concepts." - Michael, Pre-Calculus, 11 Mar 2024
                </p>
                <p>
                  "The tutor was an awesome help and easy to understand." - Chris, Calculus, 30 Jan 2024
                </p>
                <p>
                  "One of the best tutors I have ever had! Explained the process beautifully and was willing to help step by step!" - Kyle, Discrete Math, 12 Nov 2023
                </p>
                <p>
                  "very helpful in clearly explaining the issue at hand. Went above and beyond to help teach the topic even deeper which was cool. :)" - Emanuel, Pre-Calculus, 9 Oct 2023
                </p>
                <p>
                  "10/10" - Matthew, Physics, 23 Sep 2023
                </p>
                <p>
                  "this guy is awesome" - Mathias, Calculus, 15 Sep 2023
                </p>
                <p>
                  "Great tutor!" - Elainie, Physics, 7 Jun 2023
                </p>
              </div>
              <div>
                <p>
                  <em>Source: <a href="https://www.tutor.com/tutor-search/tutor/joseph-c--1653770">Tutor.com Profile</a></em>
                </p>
              </div>
            </Section>
            <Section heading="Badges">
              <div>
                <img src="https://api.accredible.com/v1/frontend/credential_website_embed_image/badge/64462099" alt="Master Tutor Badge" />
                <img src="https://api.accredible.com/v1/frontend/credential_website_embed_image/badge/64535747" alt="Advanced Tutor Badge" />
                <img src="https://api.accredible.com/v1/frontend/credential_website_embed_image/badge/64461619" alt="Intermediate Tutor Badge" />
              </div>
              <div>
                <img src="https://api.accredible.com/v1/frontend/credential_website_embed_image/badge/43248013" alt="Student Favorite 500 Badge" />
                <img src="https://api.accredible.com/v1/frontend/credential_website_embed_image/badge/43247206" alt="Student Favorite 250 Badge" />
              </div>
              <div>
                <img src="https://api.accredible.com/v1/frontend/credential_website_embed_image/badge/41593866" alt="Longevity 5yrs Badge" />
                <img src="https://api.accredible.com/v1/frontend/credential_website_embed_image/badge/41594710" alt="Longevity 1yr Badge" />
              </div>
            </Section>
        </Animation>
      </Page>
    </>
  )
}

export default TestimonialsPage
