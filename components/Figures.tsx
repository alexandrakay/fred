import Photo from './Photo';
import Reveal from './Reveal';
import { method } from '@/lib/content';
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

const gold = 'var(--accent-dot)', red = 'var(--accent-ink)';

function Rotation() {
  const R = 300, at = (a: number) => [r1(180 + R * Math.sin(rad(a))), r1(170 - R + R * Math.cos(rad(a)))];
  const [sx, sy] = at(-32), [ex, ey] = at(32);
  return (
    <>
      <path d="M10 170H350" stroke="currentColor" strokeDasharray="5 5" strokeOpacity=".55" />
      <path className="draw-line" pathLength="1" d={`M${sx} ${sy}A${R} ${R} 0 0 0 ${ex} ${ey}`} fill="none" stroke={gold} strokeWidth="2" />
      {[-28, -14, 0, 14, 28].map((a, i) => { const [x, y] = at(a); return <rect key={a} className="pop" style={{ animationDelay: 250 + i * 170 + 'ms' }} x={x - 4} y={y - 19} width="8" height="38" transform={`rotate(${-a} ${x} ${y})`} fill={red} fillOpacity={a ? .55 : 1} />; })}
      <circle cx="194" cy="170" r="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="350" y="192" textAnchor="end">Target line</text><text x="10" y="84">Club path</text><text x="180" y="216" textAnchor="middle">Face square to the arc</text>
    </>
  );
}

function LowPoint() {
  return (
    <>
      <path className="draw-line" pathLength="1" d="M36 128A260 260 0 0 0 356 128" fill="none" stroke={gold} strokeWidth="2" />
      <path d="M10 180H350" stroke="currentColor" />
      <circle cx="150" cy="171" r="9" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path className="draw-line late" pathLength="1" d="M196 60V212M150 186V212M150 206H196" stroke={red} strokeWidth="1.5" />
      <path className="pop" style={{ animationDelay: '1.7s' }} d="M155 202l-5 4 5 4M191 202l5 4-5 4" fill="none" stroke={red} strokeWidth="1.5" />
      <text x="204" y="70">Low point</text><text x="142" y="210" textAnchor="end">Ball</text><text x="350" y="210" textAnchor="end">Target →</text>
    </>
  );
}

function FaceControl() {
  return (
    <>
      <path d="M10 120H350" stroke="currentColor" strokeDasharray="5 5" strokeOpacity=".55" />
      <path className="draw-line" pathLength="1" d="M20 145L340 88.6" stroke={gold} strokeWidth="2" />
      <path className="draw-line late" pathLength="1" d="M150 120L340 153.5" stroke={red} strokeWidth="2" />
      <rect x="128" y="88" width="9" height="64" transform="rotate(10 132.5 120)" fill={red} />
      <circle cx="150" cy="123" r="9" fill="var(--ground)" stroke="currentColor" strokeWidth="1.5" />
      <circle className="launch" cx="150" cy="120" r="6" fill={red} />
      <text x="350" y="76" textAnchor="end">Club path</text><text x="10" y="112">Target line</text><text x="350" y="178" textAnchor="end">Ball starts here</text><text x="130" y="76" textAnchor="middle">Face</text>
    </>
  );
}

const drawings = { rotation: Rotation, lowpoint: LowPoint, face: FaceControl };

export function Method({ titleStyle }: { titleStyle: React.CSSProperties }) {
  return (
    <div className="method">
      {method.map(m => {
        const Drawing = drawings[m.id];
        return (
          <Reveal as="figure" key={m.id}>
            <div className="draw"><svg className="fig-svg" viewBox="0 40 360 190" fontSize="12" aria-hidden="true"><Drawing /></svg></div>
            <figcaption><h3 style={titleStyle}>{m.title}</h3>{m.body}</figcaption>
          </Reveal>
        );
      })}
    </div>
  );
}

// Shaft and arm lines traced from each frame, in the photo's own 800 × 960 pixels
const frames: { photo: PhotoName; label: string; shaft: string; arm: string }[] = [
  { photo: 'swing1', label: 'Lead arm parallel', shaft: 'M5 124L70 345', arm: 'M85 372L362 412' },
  { photo: 'swing2', label: 'Shaft parallel', shaft: 'M118 632L378 634', arm: 'M455 452L420 622' },
  { photo: 'swing3', label: 'Follow-through', shaft: 'M544 353L775 308', arm: 'M372 440L532 356' },
];

// Both the photo and the lines cover the box from the top, so they stay registered at any size
function SwingFrame({ index, sizes, style }: { index: number; sizes: string; style?: React.CSSProperties }) {
  const f = frames[index];
  return (
    <Photo name={f.photo} sizes={sizes} position="50% 0" style={style}>
      <svg viewBox="0 0 800 960" preserveAspectRatio="xMidYMin slice" aria-hidden="true" fill="none" strokeWidth="4" strokeLinecap="round">
        <path className="draw-line" pathLength="1" d={f.arm} stroke="#fff" /><path className="draw-line late" pathLength="1" d={f.shaft} stroke="var(--accent-soft)" />
      </svg>
    </Photo>
  );
}

export function SwingSequence() {
  return (
    <div className="sequence" tabIndex={0} role="group" aria-label="Swing sequence">
      {frames.map((f, i) => <Reveal as="figure" key={f.photo} delay={i * 140}><SwingFrame index={i} sizes="(max-width:700px) 78vw, 33vw" style={{ aspectRatio: '5/6' }} /><figcaption>{f.label}</figcaption></Reveal>)}
    </div>
  );
}
