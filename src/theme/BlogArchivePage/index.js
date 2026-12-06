import React from 'react';
import BlogArchivePage from '@theme-original/BlogArchivePage';
import BurgerHeader from '@site/src/components/BurgerHeader';
import SiteFooter from '@site/src/components/SiteFooter';

/**
 * Safe swizzle of BlogArchivePage — the archive page does not go through
 * BlogLayout, so it needs the site header/footer added directly.
 */
export default function BlogArchivePageWrapper(props) {
  return (
    <>
      <BurgerHeader />
      <BlogArchivePage {...props} />
      <SiteFooter />
    </>
  );
}
