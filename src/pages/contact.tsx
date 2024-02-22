// src/pages/contact.tsx
import { graphql, HeadFC, PageProps } from "gatsby"
import * as React from "react"
import { PageLayout } from "../components/PageLayout"
import { GatsbyImage, getImage } from "gatsby-plugin-image"

const ContactPage: React.FC<PageProps<Queries.ContactPageQuery>> = ({ data }) => {
     const contactImage = data.contactImage ? getImage(data.contactImage.childImageSharp) : null;

     return (
          <PageLayout>
               <div className="container mx-auto px-4 lg:px-0">
                    <h1 className="mb-8 text-4xl font-bold lg:text-5xl">Contact Me</h1>
                    <span className="text-lg">
                         <p>
                              If you have any questions or comments, please feel free to contact me at TODO: add email address.
                         </p>
                    </span>
                    <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                         {contactImage && (
                              <div className="w-full sm:w-1/5">
                                   <GatsbyImage
                                        image={contactImage}
                                        alt="Profile picture"
                                        className="w-full"
                                   />
                              </div>
                         )}
                    </div>
               </div>
          </PageLayout>
     );
};

export default ContactPage;

// This is the query that fetches the contact image. It is run at build time. The data is passed to the ContactPage component as the 'data' prop.
export const query = graphql`
  query ContactPage {
    contactImage: file(relativePath: { eq: "contact.jpg" }) {
      childImageSharp {
        gatsbyImageData(layout: FULL_WIDTH)
      }
    }
  }
`;

export const Head: HeadFC = () => <title>Contact Me</title>