/** Deterministic node layout shared by the 3D scene and the static SVG fallback. */
export type Vec = [number, number, number];

const COUNT = 34;
export const nodes: { pos: Vec; linked: boolean; order: number }[] = Array.from({ length: COUNT }, (_, i) => {
  const y = 1 - (2 * (i + 0.5)) / COUNT;
  const r = Math.sqrt(1 - y * y);
  const a = i * 2.39996; // golden angle
  const radius = 2.1 + ((i * 37) % 11) / 16;
  return {
    pos: [Math.cos(a) * r * radius, y * radius, Math.sin(a) * r * radius],
    linked: i % 2 === 0,
    order: ((i * 7) % COUNT) / COUNT,
  };
});

/** Faint background edges between nearby nodes. */
export const mesh: [number, number][] = nodes.flatMap((n, i) =>
  nodes.flatMap((m, j) => (j > i && Math.hypot(n.pos[0] - m.pos[0], n.pos[1] - m.pos[1], n.pos[2] - m.pos[2]) < 1.55 ? [[i, j] as [number, number]] : [])),
);
