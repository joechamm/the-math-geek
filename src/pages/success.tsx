import * as React from 'react';
import {
  Section,
  Page,
  Seo
} from "gatsby-theme-portfolio-minimal"

const FormSubmittedPage = () => {
  return (
    <>
      <Seo
        title="Success"
        useTitleTemplate
        description="Contact Form Submitted Successfully"
      />
      <Page>
          <Section sectionId="contact" heading="Contact Me">
            <div>
              <p>Thank you for submitting your contact information. I will be in touch with you shortly!</p>
            </div>
          </Section>
      </Page>
  </>
  )
}

export default FormSubmittedPage;
