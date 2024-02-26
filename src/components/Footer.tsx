// ./src/components/Footer.tsx
import React from 'react'
import { useSiteMetadata } from '../hooks/useSiteMetadata'
import { Link } from 'gatsby'
import { StaticImage } from 'gatsby-plugin-image'

export const Footer: React.FC = () => {
  const {
    title,
    description,
    siteUrl,
    siteImage,
    siteLanguage,
    author,
    menuLinks,
  } = useSiteMetadata()

  return (
    <footer className="bg-blue">
      <div className="container mx-auto flex max-w-5xl flex-col justify-evenly py-12 sm:flex-row">
        <div className="mb-12 sm:mb-0">
          {title && (
            <div className="mb-4 flex items-center justify-center gap-4 sm:-ml-6">
              <StaticImage
                className="inline-block"
                layout="fixed"
                height={35}
                width={35}
                src="../images/math_geek_icon_cap_feather_book_v1.jpg"
                alt={title}
              />
              <span className="text-xl font-bold uppercase text-black">
                {title}
              </span>
            </div>
          )}
        </div>
        <div className="text-center sm:text-left">
          <ul className="flex flex-col items-center gap-4 sm:flex-row">
            {menuLinks?.map(
              (nav) =>
                nav?.link && (
                  <li key={nav.link}>
                    <Link className="underline" to={nav.link}>
                      {nav.name}
                    </Link>
                  </li>
                )
            )}
          </ul>
        </div>
      </div>
    </footer>
  )
}
