import * as React from "react"
import { GatsbyImage, StaticImage } from "gatsby-plugin-image"
import {
  ContactSection,
  Section,
  Animation,
  Page,
  Seo
} from "gatsby-theme-portfolio-minimal"
import { SocialProfile, SocialProfiles } from "gatsby-theme-portfolio-minimal/src/components/SocialProfiles"
import { ContactForm } from "../components/ContactForm"

// TODO: FixMe

const ContactPage = () => {
  return (
    <>
      <Seo
        title="Contact"
        useTitleTemplate
        description="Contact Page for Joseph Cunningham, The Math Geek"
      />
      <Page useSplashScreenAnimation>
        <Animation type="fadeIn">
          <Section sectionId="contact" heading="Contact Me">
            <div>
              <p>Contact me for any inquiries or questions. I am always open to new opportunities and challenges.</p>
            </div>
            <ContactForm  />
          </Section>
        </Animation>
      </Page>
  </>
  )
}

export default ContactPage
