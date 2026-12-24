// Words brighten one after another as the text scrolls through the screen (CSS only; browsers without scroll timelines show it fully lit)
export default function Lit({ children, className = '' }: { children: string; className?: string }) {
  const words = children.split(' ');
  return <p className={'lit ' + className}>{words.map((w, i) => <span key={i} style={{ '--p': i / words.length } as React.CSSProperties}>{w} </span>)}</p>;
}
