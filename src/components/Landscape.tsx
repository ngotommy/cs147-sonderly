// Flat layered-mountain illustration. Colors come from CSS custom properties
// (--far, --mid, --near) set on the parent, so each band can recolor it.

function tree(x: number, base: number, h: number) {
  const w = h * 0.42
  return `M${x} ${base - h} L${x + w / 2} ${base} L${x - w / 2} ${base}Z`
}

const TREES = [tree(60, 300, 110), tree(115, 296, 150), tree(170, 300, 90),
  tree(1280, 288, 100), tree(1335, 284, 150), tree(1395, 290, 120)].join(' ')

export default function Landscape({ trees = false }: { trees?: boolean }) {
  return (
    <svg
      className="landscape"
      viewBox="0 0 1440 320"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <path
        className="far"
        d="M0 190 L190 100 L340 175 L540 50 L720 160 L880 85 L1060 170 L1240 60 L1440 150 V320 H0Z"
      />
      <path
        className="mid"
        d="M0 245 L170 185 L350 235 L570 150 L780 225 L980 165 L1180 235 L1330 185 L1440 215 V320 H0Z"
      />
      <path
        className="near"
        d="M0 290 C240 255 430 305 720 275 C1000 248 1210 300 1440 268 V320 H0Z"
      />
      {trees && <path className="near" d={TREES} />}
    </svg>
  )
}
