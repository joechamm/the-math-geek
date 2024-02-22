// src/pages/about.tsx
import { graphql, HeadFC, PageProps } from "gatsby"
import * as React from "react"
import { PageLayout } from "../components/PageLayout"
import { GatsbyImage, getImage } from "gatsby-plugin-image"

const AboutPage: React.FC<PageProps<Queries.AboutPageQuery>> = ({ data }) => {
     const profileImage = data.profileImage ? getImage(data.profileImage.childImageSharp) : null;

     return (
          <PageLayout>
               <div className="container mx-auto px-4 lg:px-0">
                    <h1 className="mb-8 text-4xl font-bold lg:text-5xl">About Me</h1>
                    <span className="text-lg">
                         <p>
                              I am a math geek who loves to write about math and related topics. I am also a big fan of Gatsby and Tailwind CSS.
                         </p>
                         <p>
                              I hope you enjoy reading my blog as much as I enjoy writing it.
                         </p>
                    </span>
                    <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                         {profileImage && (
                              <div className="w-full sm:w-1/5">
                                   <GatsbyImage
                                        image={profileImage}
                                        alt="Profile picture"
                                        className="w-full"
                                   />
                              </div>
                         )}
                         <div className="flex-1 text-lg">
                              <p>
                              If you have any questions or comments, please feel free to contact me at TODO: add email address.
                              </p>
                         </div>
                    </div>
               </div>
          </PageLayout>
     );
};

export default AboutPage;

// This is the query that fetches the profile image. It is run at build time. The data is passed to the AboutPage component as the 'data' prop.
export const query = graphql`
  query AboutPage {
    profileImage: file(relativePath: { eq: "profile.jpg" }) {
      childImageSharp {
        gatsbyImageData(layout: FULL_WIDTH)
      }
    }
  }
`;

export const Head: HeadFC = () => <title>About Me</title>