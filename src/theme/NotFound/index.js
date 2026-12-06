import React from 'react';
import NotFound from '@theme-original/NotFound';
import BurgerHeader from '@site/src/components/BurgerHeader';
import SiteFooter from '@site/src/components/SiteFooter';

/**
 * Safe swizzle of NotFound — gives the 404 page the site chrome too.
 */
export default function NotFoundWrapper(props) {
  return (
    <>
      <BurgerHeader />
      <NotFound {...props} />
      <SiteFooter />
    </>
  );
}
