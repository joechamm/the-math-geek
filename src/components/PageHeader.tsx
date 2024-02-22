// src/components/PageHeader.tsx
import { Link } from 'gatsby';
import React from 'react';
import { useSiteMetadata } from '../hooks/use-site-metadata';
import { StaticImage } from 'gatsby-plugin-image';

export const PageHeader: React.FC = () => {
     const { title, navigation } = useSiteMetadata();

     return (
          <header className="bg-white">
               <div className="container mx-auto flex max-w-5xl items-center justify-between py-6">
                    {title && (
                         <Link to="/" className="flex items-center gap-2 px-4 sm:w-auto sm:pb-0 lg:px-0">
                              <StaticImage
                                   src="../images/logo.png"
                                   alt={title}
                                   layout="fixed"
                                   width={35}
                                   height={35}
                              />
                              <span className='whitespace-nowrap text-xl font-bold uppercase'>{title}</span>
                         </Link>
                    )}
                    <nav className='flex w-full items-center justify-between text-sm sm:w-auto'>
                         <ul className='flex justify-between px-2 sm:px-0'>
                              {navigation?.map(
                                   (navItem) =>
                                        navItem?.path && (
                                             <li key={navItem.path} className='px-2 sm:px-4'>
                                                  <Link to={navItem.path}>{navItem.name}</Link>
                                             </li>
                                        )
                              )}
                         </ul>
                    </nav>
               </div>
          </header>
     );
};