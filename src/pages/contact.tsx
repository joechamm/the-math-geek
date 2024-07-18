import * as React from "react"
import { useEffect, useState } from "react"
import { GatsbyImage, StaticImage } from "gatsby-plugin-image"
import {
  ContactSection,
  Section,
  Animation,
  Page,
  Seo
} from "gatsby-theme-portfolio-minimal"

import * as styles from "../components/ContactForm/styles.module.css";
import { ContactFormProps } from "../components/ContactForm";
import { ContactForm } from "../components/ContactForm"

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

export default ContactPage;
