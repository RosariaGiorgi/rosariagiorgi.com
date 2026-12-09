import React, { useEffect, useRef } from 'react';

const SCRIPT_SRC = 'https://www.instagram.com/embed.js';

/**
 * Instagram post/reel embed.
 *
 * Docusaurus blog posts are MDX, so the blockquote + embed.js snippet that
 * Instagram gives you cannot be pasted in directly: (a) the `class` attribute
 * has to be `className`, and (b) `embed.js` only scans the DOM once on load, so
 * it never picks the blockquote up on a client-side route change.
 *
 * This component renders the blockquote Instagram expects and then asks
 * `embed.js` to process it, loading the script on demand. It keeps working
 * across in-app navigation, and degrades to a plain link if the script is
 * blocked (privacy extensions, no JS).
 *
 * Usage in a post:
 *
 *   import InstagramEmbed from '@site/src/components/InstagramEmbed';
 *
 *   <InstagramEmbed url="https://www.instagram.com/reel/ABC123/" captioned />
 */
export default function InstagramEmbed({ url, captioned = false, maxWidth = 540 }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const process = () => {
      if (window.instgrm?.Embeds?.process) {
        window.instgrm.Embeds.process();
      }
    };

    if (window.instgrm) {
      process();
      return;
    }

    let script = document.querySelector(`script[src="${SCRIPT_SRC}"]`);
    if (!script) {
      script = document.createElement('script');
      script.src = SCRIPT_SRC;
      script.async = true;
      script.addEventListener('load', process);
      document.body.appendChild(script);
    } else {
      script.addEventListener('load', process);
    }

    return () => {
      script?.removeEventListener('load', process);
    };
  }, [url]);

  return (
    <div ref={containerRef} style={{ margin: '2rem 0' }}>
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <blockquote
          className="instagram-media"
          data-instgrm-permalink={url}
          data-instgrm-version="14"
          {...(captioned ? { 'data-instgrm-captioned': '' } : {})}
          style={{
            background: '#FFF',
            border: 0,
            borderRadius: 3,
            boxShadow: '0 0 1px 0 rgba(0,0,0,0.5), 0 1px 10px 0 rgba(0,0,0,0.15)',
            margin: '1px',
            maxWidth,
            minWidth: 326,
            padding: 0,
            width: 'calc(100% - 2px)',
          }}
        >
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'block',
              padding: '16px',
              fontFamily: 'Arial, sans-serif',
              fontSize: 14,
              color: '#3897f0',
              textAlign: 'center',
              textDecoration: 'none',
            }}
          >
            View this post on Instagram
          </a>
        </blockquote>
      </div>
      {/* Fallback that survives an embed failure: embed.js replaces the
          blockquote with an iframe, and if that iframe never loads (blocked
          script, offline, tracker blocker) the reader would otherwise have
          nothing but a 1px-tall frame. */}
      <p style={{ textAlign: 'center', fontSize: '0.85rem', marginTop: '0.5rem' }}>
        <a href={url} target="_blank" rel="noopener noreferrer">
          Watch on Instagram
        </a>
      </p>
    </div>
  );
}
