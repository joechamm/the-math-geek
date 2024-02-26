// ./src/components/Header.tsx
import { Link } from 'gatsby'
import React from 'react'
import { useSiteMetadata } from '../hooks/useSiteMetadata'
import { StaticImage } from 'gatsby-plugin-image'

export const Header: React.FC = () => {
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
    <header className="bg-white">
      <div className="container mx-auto flex max-w-5xl items-center justify-between py-6">
        {title && (
          <Link
            to="/"
            className="flex items-center gap-2 px-4 sm:w-auto sm:pb-0 lg:px-0"
          >
            <StaticImage
              src="../images/math_geek_icon_cap_feather_book_v1.jpg"
              alt={title}
              layout="fixed"
              width={50}
              height={50}
            />
            <span className="whitespace-nowrap text-xl font-bold uppercase">
              {title}
            </span>
          </Link>
        )}
        <nav className="flex w-full items-center justify-between text-sm sm:w-auto">
          <ul className="flex justify-between px-2 sm:px-0">
            {menuLinks?.map(
              (navItem) =>
                navItem?.name && (
                  <li key={navItem.name} className="px-2 sm:px-4">
                    <Link to={navItem.link || '/'}>{navItem.name}</Link>
                  </li>
                )
            )}
          </ul>
        </nav>
      </div>
    </header>
  )
}
