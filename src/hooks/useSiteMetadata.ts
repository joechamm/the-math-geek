// src/hooks/use-site-metadata.ts
import { graphql, useStaticQuery } from 'gatsby'

// eslint-disable-next-line @typescript-eslint/explicit-function-return-type
export const useSiteMetadata = () => {
  const data = useStaticQuery<{
    site: { siteMetadata: Queries.SiteSiteMetadata }
  }>(graphql`
    query SiteMetadataQuery {
      site {
        siteMetadata {
          title
          description
          siteUrl
          siteImage
          siteLanguage
          siteKeywords
          author {
            name
            email
            twitter
            linkedin
          }
          menuLinks {
            name
            link
          }
        }
      }
    }
  `)

  return data.site.siteMetadata
}
