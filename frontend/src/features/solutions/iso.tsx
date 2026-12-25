/** Flat isometric drawing: used for the preview, the no-WebGL diagram and the industry scenes. */
const at = (x: number, y: number, z: number) => `${((x - z) * 0.866).toFixed(1)},${((x + z) * 0.5 - y).toFixed(1)}`;
const TONES = {
  stone: ["#303336", "#222427", "#191b1d"], metal: ["#aeb2b6", "#7a7e83", "#595d61"], base: ["#222426", "#161819", "#0f1011"],
  amber: ["var(--accent-hi)", "var(--accent-mid)", "var(--accent-lo)"], red: ["#ff7a7a", "#e0393f", "#a3222a"], white: ["#f4f5f7", "#c3c8d1", "#9aa1ad"], glass: ["#8fa0b855", "#8fa0b833", "#8fa0b822"],
} as const;
type Tone = keyof typeof TONES;

/** A box at (x, y, z) with width w, height h and depth d. */
function Box({ x, y = 0, z, w, h, d, t = "stone" }: { x: number; y?: number; z: number; w: number; h: number; d: number; t?: Tone }) {
  const [top, left, right] = TONES[t];
  return (
    <g>
      <polygon fill={left} points={[at(x, y, z + d), at(x + w, y, z + d), at(x + w, y + h, z + d), at(x, y + h, z + d)].join(" ")} />
      <polygon fill={right} points={[at(x + w, y, z), at(x + w, y, z + d), at(x + w, y + h, z + d), at(x + w, y + h, z)].join(" ")} />
      <polygon fill={top} points={[at(x, y + h, z), at(x + w, y + h, z), at(x + w, y + h, z + d), at(x, y + h, z + d)].join(" ")} />
    </g>
  );
}

const Plinth = ({ x, z, w, d, on }: { x: number; z: number; w: number; d: number; on?: boolean }) => (
  <>
    <Box x={x} y={-12} z={z} w={w} h={12} d={d} t="base" />
    <polyline fill="none" stroke={on ? "var(--accent)" : "#3f4347"} strokeWidth={on ? 3 : 1.5} points={[at(x, 0, z + d), at(x + w, 0, z + d), at(x + w, 0, z)].join(" ")} />
  </>
);

const DIAGRAM = [
  { label: "1 Business", at: [-20, -20], lx: 0, ly: -110 },
  { label: "2 Threat", at: [-190, 110], lx: -260, ly: 60 },
  { label: "3 AI investigation", at: [-190, -130], lx: -52, ly: -215 },
  { label: "4 Human approval", at: [150, 60], lx: 78, ly: 180 },
  { label: "5 Record", at: [110, -170], lx: 242, ly: -102 },
] as const;

/** The whole world as one drawing. */
export function WorldDiagram({ active = null, labels = true, className = "size-full" }: { active?: number | null; labels?: boolean; className?: string }) {
  const dim = (i: number) => (active === null || active === i ? 1 : 0.3);
  return (
    <svg viewBox="-330 -270 660 480" className={className} aria-hidden>
      <g opacity={dim(4)}><Plinth x={60} z={-220} w={110} d={90} on={active === 4} /><Box x={75} z={-210} w={80} h={60} d={12} t="base" />{[0, 1, 2].map((i) => <Box key={i} x={80} y={8 + i * 18} z={-185} w={60} h={10} d={22} t="metal" />)}<Box x={65} y={66} z={-215} w={100} h={10} d={75} t="metal" /></g>
      <g opacity={dim(2)}><Plinth x={-250} z={-190} w={130} d={130} on={active === 2} /><Box x={-235} z={-95} w={16} h={70} d={16} t="metal" /><Box x={-243} y={70} z={-103} w={32} h={14} d={32} t="glass" /><Box x={-200} y={24} z={-140} w={26} h={30} d={26} t="amber" /><Box x={-165} z={-180} w={40} h={74} d={10} /></g>
      <g opacity={dim(0)}><Plinth x={-80} z={-80} w={150} d={130} on={active === 0} /><Box x={-55} z={-65} w={100} h={95} d={40} />{[0, 1, 2, 3].map((i) => <Box key={i} x={-45} y={14 + i * 20} z={-24} w={80} h={5} d={1} t="metal" />)}<Box x={-65} z={0} w={75} h={45} d={40} t="metal" /><Box x={-65} y={45} z={20} w={75} h={6} d={30} t="amber" /><Box x={25} z={5} w={35} h={55} d={35} t="glass" /></g>
      <g opacity={dim(1)}><Plinth x={-230} z={70} w={80} d={80} on={active === 1} /><Box x={-215} z={85} w={18} h={70} d={18} t="base" /><Box x={-190} z={100} w={16} h={44} d={16} t="base" /><Box x={-211} y={82} z={89} w={10} h={10} d={10} t="red" />{[0, 1, 2].map((i) => <Box key={i} x={-145 + i * 24} y={12} z={88 - i * 24} w={11} h={11} d={11} t="red" />)}</g>
      <g opacity={dim(3)}><Plinth x={100} z={10} w={110} d={100} on={active === 3} /><Box x={125} z={30} w={24} h={30} d={60} t="metal" /><Box x={128} y={30} z={40} w={6} h={30} d={40} t="amber" /><Box x={165} z={47} w={24} h={46} d={26} t="white" /><Box x={168} y={50} z={50} w={18} h={18} d={20} t="white" /></g>
      {labels && DIAGRAM.map((l, i) => <text key={l.label} x={l.lx} y={l.ly} textAnchor="middle" fontSize="15" fill={active === i ? "var(--accent)" : "#f4f5f7"} opacity={dim(i)}>{l.label}</text>)}
    </svg>
  );
}

/** One miniature environment per industry. */
export function IndustryScene({ id }: { id: string }) {
  return (
    <svg viewBox="-220 -170 440 300" className="w-full" aria-hidden>
      <Plinth x={-120} z={-120} w={240} d={240} />
      {id === "e-commerce" && (<>
        <Box x={-95} z={-95} w={110} h={70} d={60} t="metal" /><Box x={-95} y={70} z={-95} w={110} h={10} d={60} t="base" />
        {[0, 1, 2, 3, 4].map((i) => <Box key={i} x={-95 + i * 22} y={50} z={-35} w={22} h={6} d={22} t={i % 2 ? "base" : "amber"} />)}
        <Box x={-60} z={-36} w={40} h={38} d={2} t="glass" />
        {[[40, -40], [65, -40], [40, -12], [65, 30]].map(([x, z]) => <Box key={`${x}${z}`} x={x} z={z} w={20} h={20} d={20} />)}
        {[0, 1, 2].map((i) => <Box key={i} x={-60 + i * 30} z={55 + i * 8} w={12} h={28} d={12} t="white" />)}
        <Box x={55} y={4} z={75} w={14} h={14} d={14} t="red" />
      </>)}
      {id === "financial" && (<>
        <Box x={-100} z={-100} w={130} h={12} d={90} t="metal" />
        {[0, 1, 2, 3].map((i) => <Box key={i} x={-92 + i * 32} y={12} z={-28} w={14} h={68} d={14} t="metal" />)}
        <Box x={-92} y={12} z={-92} w={114} h={68} d={50} /><Box x={-102} y={80} z={-102} w={134} h={12} d={94} t="metal" /><Box x={-80} y={92} z={-80} w={90} h={12} d={50} t="base" />
        <Box x={55} z={-30} w={50} h={60} d={50} t="base" /><Box x={68} y={18} z={20} w={24} h={24} d={3} t="amber" />
        {[0, 1, 2, 3].map((i) => <Box key={i} x={-30} y={i * 7} z={60} w={34} h={5} d={22} t="white" />)}
        <Box x={60} y={4} z={70} w={14} h={14} d={14} t="red" />
      </>)}
      {id === "enterprise" && (<>
        <Box x={-105} z={-105} w={55} h={125} d={55} />{[0, 1, 2, 3, 4].map((i) => <Box key={i} x={-98} y={15 + i * 22} z={-49} w={40} h={6} d={1} t="metal" />)}
        {[0, 1, 2].map((i) => (<g key={i}><Box x={-20 + i * 42} z={-90} w={28} h={70} d={45} t="base" /><Box x={-13 + i * 42} y={55} z={-44} w={6} h={6} d={1} t="amber" /></g>))}
        {[0, 1, 2].map((i) => (<g key={i}><Box x={-70 + i * 60} z={25} w={40} h={20} d={28} t="metal" /><Box x={-68 + i * 60} y={20} z={25} w={36} h={24} d={5} t="glass" /><Box x={-58 + i * 60} z={65} w={14} h={30} d={14} t="white" /></g>))}
        <Box x={85} y={4} z={-5} w={14} h={14} d={14} t="red" />
      </>)}
    </svg>
  );
}
