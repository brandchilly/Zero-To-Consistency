const Bar = ({ y }) => (
  <>
    <path className="gap" d={`M230 ${y}v130`} />
    <path className="bar" d={`M230 ${y}v130`} />
  </>
)

// The middle link has a gap on its right side. The bridge covers it until the lens arrives.
const Links = () => (
  <>
    <g className="above"><rect x="175" y="-260" width="110" height="170" rx="55" /></g>
    <rect x="175" y="-40" width="110" height="170" rx="55" />
    <path d="M285 250V235A55 55 0 0 0 175 235V295A55 55 0 0 0 285 295V282" />
    <path className="bridge" d="M285 249V283" />
    <rect x="175" y="400" width="110" height="170" rx="55" />
    <rect x="175" y="620" width="110" height="170" rx="55" />
    <g className="above"><Bar y={-130} /></g>
    <Bar y={90} />
    <Bar y={310} />
    <Bar y={530} />
    <path className="shard" d="M291 256l9 4-7 7z" />
    <path className="shard" d="M276 264l8 1-5 8z" />
    <path className="shard" d="M297 272l7 5-9 3z" />
  </>
)

// Hero picture: a magnifying glass checks the chain and stops at the weak link.
export default function Diagnosis() {
  return (
    <svg className="diagnosis" viewBox="0 0 460 560" aria-hidden="true">
      <clipPath id="lens"><circle r="112" /></clipPath>
      <g className="scene">
        <Links />
        <g className="lens">
          <path className="handle" d="M84 84L158 158" />
          <circle className="glass" r="112" />
          <g clipPath="url(#lens)"><g className="magnified"><Links /></g></g>
          <circle className="rim" r="112" />
        </g>
      </g>
    </svg>
  )
}
