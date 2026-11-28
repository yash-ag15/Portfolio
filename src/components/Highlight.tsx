/**
 * Renders text where **double-starred** phrases get an animated marker
 * highlight, e.g. "I build **backend systems** and apps".
 */
export function Highlight({ text }: { text: string }) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <mark key={i} className="marker" style={{ animationDelay: `${300 + (i - 1) * 180}ms` }}>
            {part}
          </mark>
        ) : (
          part
        ),
      )}
    </>
  );
}

/** The same text with the ** markers removed, for metadata and plain contexts. */
export const plain = (text: string) => text.replace(/\*\*/g, "");
