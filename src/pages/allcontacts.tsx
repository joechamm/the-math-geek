import * as React from "react";
import { Section, Page, Seo } from "gatsby-theme-portfolio-minimal";
import Contacts from "../components/Contacts";

const AllContactsPage = () => {
  return (
    <>
      <Seo
        title="All Contacts"
        useTitleTemplate
        description="All Contacts Page for Joseph Cunningham, The Math Geek"
      />
      <Page useSplashScreenAnimation>
        <Section sectionId="all-contacts" heading="All Contacts">
          <Contacts />
        </Section>
      </Page>
    </>
  );
};

export default AllContactsPage;
