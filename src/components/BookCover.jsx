import React from 'react';

/**
 * Book cover image with a book-like treatment, used in markdown pages.
 */
export default function BookCover({ src, alt, width = 340 }) {
  return (
    <div className="book-cover-figure">
      <img src={src} alt={alt} style={{ maxWidth: width }} />
    </div>
  );
}
