import React from 'react'
import { useSiteMetadata } from '../hooks/useSiteMetadata'

export const SEO: React.FC = () => {
  const {
    title,
    description,
    siteUrl,
    siteImage,
    siteLanguage,
    siteKeywords,
    geo,
    author,
  } = useSiteMetadata()

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description ?? ''} />
      <meta name="keywords" content={siteKeywords?.join(', ') ?? ''} />
      <meta name="author" content={author?.name ?? ''} />
      <meta name="robots" content="index,follow" />
      <meta name="geo.placename" content={geo?.placename ?? ''} />
      <meta name="geo.region" content={geo?.region ?? ''} />
      <meta name="twitter:username" content={author?.twitter ?? ''} />
      <meta name="linkedin:url" content={author?.linkedin ?? ''} />
      <meta http-equiv="content-language" content={siteLanguage ?? ''} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="canonical" href={siteUrl ?? ''} />
    </>
  )
}
