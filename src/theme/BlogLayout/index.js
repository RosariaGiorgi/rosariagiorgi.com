import React from 'react';
import clsx from 'clsx';
import BlogLayout from '@theme-original/BlogLayout';
import BurgerHeader from '@site/src/components/BurgerHeader';
import SiteFooter from '@site/src/components/SiteFooter';

/**
 * Safe swizzle of BlogLayout — adds the site's light header (inline menu +
 * burger overlay) and the dark site footer to all blog-family pages, then
 * delegates to the original layout.
 *
 * For the books collection, the landing page (Books overview at /books) is
 * filtered out of the sidebar: the header link already points there, so the
 * side menu lists only the actual pages.
 */
export default function BlogLayoutWrapper(props) {
  const { sidebar, ...rest } = props;
  const isBooks = sidebar?.title === 'Books';
  const filteredSidebar =
    isBooks
      ? {
          ...sidebar,
          // Hide the redundant "Books" self-entry and the unlisted
          // Curiosities page (direct-link only) from the side menu.
          items: sidebar.items.filter(
            (item) =>
              item.permalink.replace(/\/$/, '') !== '/books' &&
              !item.unlisted
          ),
        }
      : sidebar;
  return (
    <>
      <BurgerHeader />
      <BlogLayout {...rest} sidebar={filteredSidebar} />
      <SiteFooter />
    </>
  );
}
