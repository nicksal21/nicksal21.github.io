'use client';

import { useState } from 'react';
import Image from 'next/image';

function embedSrc(type, url) {
  const target = new URL(url);
  if (type === 'tableau') {
    return `${target.origin}${target.pathname}?:embed=y&:display_count=yes&:showVizHome=no`;
  }
  if (type === 'powerbi') {
    target.searchParams.set('embedded', 'true');
    target.searchParams.set('showFilterPane', 'false');
    return target.toString();
  }
  return url;
}

// Demos load on request: the hosted apps sleep when idle, and a visitor should
// see the project first, not a hosting provider's loading screen.
export default function DemoEmbed({ project }) {
  const [started, setStarted] = useState(false);
  const { embedType, embedUrl, embedConfig, cover, title, demoNote } = project;
  const isApp = embedType === 'render' || embedType === 'flask';
  const height = embedConfig?.height ?? '800px';

  return (
    <div className="demo">
      {started ? (
        <iframe src={embedSrc(embedType, embedUrl)} title={`${title} demo`} style={{ height }} allow="clipboard-write" allowFullScreen />
      ) : (
        <div className={cover?.bleed ? 'demo-poster demo-poster-dark' : 'demo-poster'}>
          {cover && <Image src={cover.src} alt={cover.alt} width={cover.width} height={cover.height} priority />}
        </div>
      )}
      <div className="demo-bar">
        {!started && (
          <button type="button" className="button button-primary" onClick={() => setStarted(true)}>
            {isApp ? 'Start the demo' : 'Open the dashboard'}
          </button>
        )}
        <p>
          {isApp && 'The demo server sleeps when idle, so it can take up to a minute to start. '}
          {demoNote}
          {!isApp && !started && cover?.caption}
        </p>
      </div>
    </div>
  );
}
