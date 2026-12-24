export default function Quote({ name, text }: { name: string; text: string }) {
  return <figure className="voice"><blockquote>“{text}”</blockquote><figcaption>{name}</figcaption></figure>;
}
