// src/components/PageLayout.tsx
import React from 'react';
import { PageFooter } from './PageFooter';
import { PageHeader } from './PageHeader';

export const PageLayout: React.FC<React.PropsWithChildren> = ({ children }) => {
     return (
          <main className='font-sans font-light'>
               <PageHeader />
               <div className='mx-auto mb-12 max-w-5xl'>{children}</div>
               <PageFooter />
          </main>
     );
};