import Photo from './Photo';
import Reveal from './Reveal';
import type { PhotoName } from '@/lib/photos';

const rad = (d: number) => (d * Math.PI) / 180;
const r1 = (n: number) => Math.round(n * 10) / 10;
const smooth = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

// Face-on swing modelled as two levers (arms and club), sampled at even steps of arm rotation like a strobe photo.
// The wrists hold their angle, release into the ball, then re-hinge, so the club spreads out where it moves most.
const ARM = 150, CLUB = 230;
function pose(arm: number) {
  const hinge = -98 * (1 - smooth(-112, 4, arm) ** 2) + 92 * smooth(14, 118, arm);
  const hx = ARM * Math.sin(rad(arm)), hy = ARM * Math.cos(rad(arm));
  return { hx, hy, cx: hx + CLUB * Math.sin(rad(arm + hinge)), cy: hy + CLUB * Math.cos(rad(arm + hinge)) };
}
const path = (from: number, to: number, pick: (p: ReturnType<typeof pose>) => [number, number]) =>
  Array.from({ length: to - from + 1 }, (_, i) => pick(pose(from + i)).map(r1).join(',')).join(' ');

export function SwingFigure({ style }: { style?: React.CSSProperties }) {
  const steps = 46, start = -122, end = 122;
  const poses = Array.from({ length: steps }, (_, i) => pose(start + ((end - start) * i) / (steps - 1)));
  const low = Array.from({ length: 61 }, (_, i) => pose(i / 2 - 15)).reduce((a, b) => (b.cy > a.cy ? b : a));
  const ground = r1(low.cy), lx = r1(low.cx), bx = r1(low.cx - 26);
  return (
    <Reveal className="fig-wrap"><svg className="fig-svg strobe" viewBox="-400 -300 800 740" style={style} role="img" aria-label="Diagram of a golf swing seen face-on: the club at even steps of arm rotation, with the low point just ahead of the ball">
      <g stroke="var(--accent-soft)" strokeWidth="1">
        {poses.map((p, i) => <line key={i} x1={r1(p.hx)} y1={r1(p.hy)} x2={r1(p.cx)} y2={r1(p.cy)} style={{ '--d': i * 26 + 'ms' } as React.CSSProperties} />)}
      </g>
      <polyline className="trace" pathLength="1" points={path(start, end, p => [p.cx, p.cy])} fill="none" stroke="var(--accent-soft)" strokeWidth="2" />
      <polyline className="trace" pathLength="1" points={path(start, end, p => [p.hx, p.hy])} fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d={`M-390 ${ground}H390M${lx} ${ground + 8}v30M${bx} ${ground + 8}v30`} stroke="currentColor" strokeOpacity=".7" />
      <circle cx={bx} cy={ground - 7} r="7" fill="currentColor" />
      <circle r="3" fill="currentColor" />
      <g fontSize="15">
        <text x={bx - 10} y={ground + 36} textAnchor="end">Ball</text>
        <text x={lx + 10} y={ground + 36}>Low point</text>
        <text x="390" y={ground + 36} textAnchor="end">Target →</text>
        <text y="-14" textAnchor="middle">Swing center</text>
      </g>
    </svg></Reveal>
  );
}

const frames: PhotoName[] = ['swing1', 'swing2', 'swing3'];

export function SwingSequence() {
  return (
    <div className="sequence" tabIndex={0} role="group" aria-label="Swing sequence">
      {frames.map((name, i) => <Reveal key={name} delay={i * 140}><Photo name={name} sizes="(max-width:700px) 78vw, 33vw" position="50% 0" style={{ aspectRatio: '5/6' }} /></Reveal>)}
    </div>
  );
}
