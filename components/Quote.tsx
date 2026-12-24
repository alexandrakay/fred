// A testimonial card. `highlight` is a phrase from the text itself, shown in the accent color
export default function Quote({ name, text, highlight }: { name: string; text: string; highlight: string }) {
  const [before, after] = text.split(highlight);
  return <figure className="voice" data-short={text.length < 200}><blockquote>“{before}<em>{highlight}</em>{after}”</blockquote><figcaption>{name}</figcaption></figure>;
}
