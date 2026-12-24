import React, { useEffect, useRef, useState } from 'react';

// Excalidraw needs the browser (window/document), so it is loaded
// client-side only, after mount. Gatsby renders this page to static
// HTML at build time; the board itself appears once JS runs.
//
// Persistence: the scene is saved to localStorage on every change and
// restored on load, so a visitor's board survives a refresh. This is
// per-browser only; saved boards per student are a later phase.
//
// Communication: the "Session chat & voice" panel embeds a Jitsi Meet
// room (free, no account) with text chat and voice/video, alongside the
// board. The room name is random per session; share the board link and
// room name with the student, or start a private Excalidraw live room
// from the header for shared drawing.
const STORAGE_KEY = 'themathgeek-whiteboard-scene';

const WhiteboardPage: React.FC = () => {
  const [Excalidraw, setExcalidraw] = useState<React.ComponentType<any> | null>(null);
  const [initialData, setInitialData] = useState<any>(null);
  const [showChat, setShowChat] = useState(false);
  const [roomName, setRoomName] = useState('');
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const mod = await import('@excalidraw/excalidraw');
      await import('@excalidraw/excalidraw/index.css');
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved && mounted) {
          setInitialData(JSON.parse(saved));
        }
      } catch (e) {
        // Corrupt or unavailable storage: start with a blank board.
      }
      if (mounted) {
        setExcalidraw(() => mod.Excalidraw);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const handleChange = (elements: any, appState: any, files: any) => {
    if (saveTimer.current) {
      clearTimeout(saveTimer.current);
    }
    saveTimer.current = setTimeout(() => {
      try {
        window.localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ elements, appState: { viewBackgroundColor: appState.viewBackgroundColor }, files })
        );
      } catch (e) {
        // Storage full (large images) or unavailable: board still works.
      }
    }, 500);
  };

  const clearBoard = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch (e) {}
    window.location.reload();
  };

  const startChat = () => {
    if (!roomName) {
      const suffix = Math.random().toString(36).slice(2, 10);
      setRoomName(`TheMathGeekSession-${suffix}`);
    }
    setShowChat(true);
  };

  const buttonStyle: React.CSSProperties = {
    padding: '0.35rem 0.8rem',
    borderRadius: '6px',
    border: '1px solid #ccc',
    background: '#fff',
    cursor: 'pointer',
    fontSize: '0.9rem',
    textDecoration: 'none',
    color: '#232129',
  };

  return (
    <main style={{ display: 'flex', flexDirection: 'column', height: '100vh', fontFamily: 'system-ui, sans-serif' }}>
      <header
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '0.6rem',
          padding: '0.55rem 1rem',
          borderBottom: '1px solid #e5e5e5',
          background: '#fafafa',
        }}
      >
        <a href="/" style={{ fontWeight: 700, color: '#232129', textDecoration: 'none', marginRight: '0.4rem' }}>
          The Math Geek
        </a>
        <span style={{ color: '#555', marginRight: 'auto' }}>Whiteboard — draw, type, and drop in images. Your board is saved in this browser.</span>
        <a href="https://excalidraw.com/#room" target="_blank" rel="noreferrer" style={buttonStyle}>
          Start a private live board
        </a>
        <button type="button" onClick={startChat} style={buttonStyle}>
          Session chat &amp; voice
        </button>
        <a href="https://www.desmos.com/calculator" target="_blank" rel="noreferrer" style={buttonStyle}>
          Desmos
        </a>
        <button type="button" onClick={clearBoard} style={buttonStyle}>
          Clear board
        </button>
      </header>
      <div style={{ display: 'flex', flex: 1, minHeight: 0 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          {Excalidraw ? (
            <Excalidraw initialData={initialData} onChange={handleChange} />
          ) : (
            <p style={{ padding: '1rem' }}>Loading whiteboard…</p>
          )}
        </div>
        {showChat && roomName && (
          <aside
            style={{
              width: 'min(380px, 45vw)',
              borderLeft: '1px solid #e5e5e5',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div style={{ padding: '0.5rem 0.75rem', borderBottom: '1px solid #e5e5e5', fontSize: '0.85rem' }}>
              <strong>Session room:</strong> {roomName}
              <br />
              Share this room name with your student; they join at{' '}
              <a href={`https://meet.jit.si/${roomName}`} target="_blank" rel="noreferrer">
                meet.jit.si/{roomName}
              </a>
              . Use the chat icon inside for text chat.
              <button
                type="button"
                onClick={() => setShowChat(false)}
                style={{ ...buttonStyle, float: 'right', padding: '0.15rem 0.5rem' }}
              >
                Close
              </button>
            </div>
            <iframe
              title="Session chat and voice"
              src={`https://meet.jit.si/${roomName}#config.prejoinPageEnabled=false&config.startWithVideoMuted=true`}
              allow="camera; microphone; fullscreen; display-capture; autoplay"
              style={{ flex: 1, border: 'none', width: '100%' }}
            />
          </aside>
        )}
      </div>
    </main>
  );
};

export default WhiteboardPage;

export const Head = () => <title>Whiteboard · The Math Geek</title>;
