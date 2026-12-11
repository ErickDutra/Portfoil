/**
 * Renders a translated string, turning `**text**` into <strong>text</strong>.
 * Keeps markup out of the JSON files and avoids dangerouslySetInnerHTML.
 */
function RichText({ text }: { text: string }) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return (
    <>
      {parts.map((part, i) => (i % 2 === 1 ? <strong key={i}>{part}</strong> : part))}
    </>
  );
}

export default RichText;
