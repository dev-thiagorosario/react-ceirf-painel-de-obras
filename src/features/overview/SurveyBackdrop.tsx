// A malha é um relevo abstrato, sem correspondência com localidades ou obras reais.
const subdivisions = 36

function project(x: number, y: number) {
  const ridge = 210 * Math.exp(-((x - .33) ** 2 * 11 + (y - .57) ** 2 * 16))
  const crest = 96 * Math.exp(-((x - .79) ** 2 * 21 + (y - .32) ** 2 * 17))
  const valley = 49 * Math.exp(-((x - .58) ** 2 * 28 + (y - .54) ** 2 * 22))

  return [
    (210 + x * 1060 - y * 430).toFixed(1),
    (330 + x * 185 + y * 345 - ridge - crest + valley).toFixed(1),
  ].join(',')
}

const mesh = Array.from({ length: subdivisions + 1 }, (_, line) => {
  const axis = line / subdivisions
  const cross = Array.from({ length: subdivisions + 1 }, (_, point) => point / subdivisions)

  return {
    across: cross.map((point) => project(point, axis)).join(' '),
    along: cross.map((point) => project(axis, point)).join(' '),
  }
})

export function SurveyBackdrop() {
  return (
    <div className="survey-backdrop" aria-hidden="true">
      <svg className="survey-mesh" viewBox="0 0 1320 880" preserveAspectRatio="xMinYMax slice">
        <g fill="none">
          {mesh.map(({ across, along }, index) => (
            <g key={across} className={index % 6 === 0 ? 'survey-major' : undefined}>
              <polyline points={across} />
              <polyline points={along} />
            </g>
          ))}
        </g>
      </svg>
    </div>
  )
}
