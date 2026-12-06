import React from 'react';
import MDXPage from '@theme-original/MDXPage';
import BurgerHeader from '@site/src/components/BurgerHeader';
import SiteFooter from '@site/src/components/SiteFooter';

/**
 * Safe swizzle of MDXPage — markdown/plain pages (src/pages/*.md|mdx) get
 * the site's light header (inline menu + burger overlay) and dark footer.
 *
 * Pages can opt out of the light header by setting
 * `sliderPage: true` in front matter (used by full-viewport slider pages,
 * which render their own chrome).
 */
export default function MDXPageWrapper(props) {
  const frontMatter = props.content?.metadata?.frontMatter ?? {};
  const isSliderPage = frontMatter.sliderPage === true;
  return (
    <>
      {!isSliderPage && <BurgerHeader />}
      <MDXPage {...props} />
      {!isSliderPage && <SiteFooter />}
    </>
  );
}
