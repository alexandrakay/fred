// One student on the Testimonials page: short quotes are shown large, long ones open with a phrase from the text itself
export default function Quote({ name, text, highlight }: { name: string; text: string; highlight: string }) {
  const long = text.length > 260;
  const phrase = highlight[0].toUpperCase() + highlight.slice(1);
  return (
    <figure className="voice">
      <figcaption>{name}</figcaption>
      <blockquote>
        {long && <p className="voice-lead" aria-hidden="true">{phrase}</p>}
        <p className={long ? 'voice-full' : 'voice-lead'}>“{text}”</p>
      </blockquote>
    </figure>
  );
}
