import React, { useEffect, useState } from 'react';

// Excalidraw needs the browser (window/document), so it is loaded
// client-side only, after mount. Gatsby renders this page to static
// HTML at build time; the board itself appears once JS runs.
const WhiteboardPage: React.FC = () => {
  const [Excalidraw, setExcalidraw] = useState<React.ComponentType | null>(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const mod = await import('@excalidraw/excalidraw');
      await import('@excalidraw/excalidraw/index.css');
      if (mounted) {
        setExcalidraw(() => mod.Excalidraw);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <main style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <header
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '0.75rem',
          padding: '0.6rem 1rem',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <strong>The Math Geek — Whiteboard</strong>
        <span>
          Draw, type, and drop in images. For a live session together, start a
          room and send your student the link:
        </span>
        <a
          href="https://excalidraw.com/#room"
          target="_blank"
          rel="noreferrer"
        >
          Start a private live session
        </a>
        <a href="https://www.desmos.com/calculator" target="_blank" rel="noreferrer">
          Desmos graphing calculator
        </a>
      </header>
      <div style={{ flex: 1, minHeight: 0 }}>
        {Excalidraw ? (
          <Excalidraw />
        ) : (
          <p style={{ padding: '1rem', fontFamily: 'system-ui, sans-serif' }}>
            Loading whiteboard…
          </p>
        )}
      </div>
    </main>
  );
};

export default WhiteboardPage;

export const Head = () => <title>Whiteboard · The Math Geek</title>;
