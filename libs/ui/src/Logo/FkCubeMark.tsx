/** Ember on graphite — isometric cube assembled from F (left) and K (right). */

const EMBER = '#F65A1A'
const EMBER_HOT = '#FF7A38'
const EMBER_DIM = '#E04A0F'
const EMBER_CORE = '#9A310E'
const GRAPHITE_TOP = '#2F2F34'
const GRAPHITE_LEFT = '#1B1B1E'
const GRAPHITE_RIGHT = '#131315'
const GRAPHITE_CREASE = '#0B0B0C'

const CUBE_TOP = '32,4 58,17 32,30 6,17'
const CUBE_LEFT = '6,17 32,30 32,58 6,45'
const CUBE_RIGHT = '32,30 58,17 58,45 32,58'

const F_SHADOW =
  '7.6,20.4 30.4,31.9 30.4,37.8 15.9,30.5 15.9,34.4 26.3,39.6 26.3,45.2 15.9,40 15.9,49.1 7.6,44.9'
const F_FACE =
  '7.6,19.2 30.4,30.6 30.4,36.5 15.9,29.2 15.9,33.1 26.3,38.3 26.3,43.9 15.9,38.7 15.9,48.5 7.6,44.4'
const F_HOT = '7.6,19.2 30.4,30.6 30.4,33.1 7.6,21.7'

const K_SHADOW =
  '33,32.1 40.8,28.2 40.8,36.4 49.7,23.8 57,20.2 57,25.5 45,38.8 57,40.1 57,44.7 49.7,48.3 40.8,45.3 40.8,52.7 33,56.6'
const K_FACE =
  '33,30.9 40.8,27 40.8,35.1 49.7,22.6 57,18.9 57,24.2 45,37.5 57,38.8 57,44.1 49.7,47.8 40.8,44.1 40.8,52.2 33,56.1'
const K_HOT = '33,30.9 40.8,27 40.8,29.5 33,33.4'

const WEST_RIM = '6,17 32,4 34.1,5 8.1,18'
const NORTH_RIM = '29.9,5 55.9,18 58,17 32,4'

export interface FkCubeMarkProps {
  titleId: string
  descId: string
  /** When false, hide from AT because the wordmark already names the brand. */
  labelled?: boolean
}

/**
 * Cube assembled from block F (left) and K (right) — forged ember on graphite.
 * Reads at 24–40px header sizes and at hero scale.
 */
export function FkCubeMark({
  titleId,
  descId,
  labelled = true,
}: FkCubeMarkProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      width="100%"
      height="100%"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="geometricPrecision"
      role="img"
      aria-labelledby={labelled ? `${titleId} ${descId}` : undefined}
      aria-hidden={labelled ? undefined : true}
      focusable="false"
    >
      {labelled ? (
        <>
          <title id={titleId}>ForgeKit</title>
          <desc id={descId}>
            Isometric cube made of the initials F and K in ember on graphite.
          </desc>
        </>
      ) : null}
      <polygon points={CUBE_RIGHT} fill={GRAPHITE_RIGHT} />
      <polygon points={CUBE_LEFT} fill={GRAPHITE_LEFT} />
      <polygon points={CUBE_TOP} fill={GRAPHITE_TOP} />
      <polygon points={NORTH_RIM} fill={EMBER_DIM} />
      <polygon points={WEST_RIM} fill={EMBER_HOT} />
      <polygon points={F_SHADOW} fill={EMBER_CORE} />
      <polygon points={K_SHADOW} fill={EMBER_CORE} />
      <polygon points={F_FACE} fill={EMBER} />
      <polygon points={K_FACE} fill={EMBER_DIM} />
      <polygon points={F_HOT} fill={EMBER_HOT} />
      <polygon points={K_HOT} fill={EMBER} />
      <line
        x1="32"
        y1="30"
        x2="32"
        y2="58"
        stroke={GRAPHITE_CREASE}
        strokeWidth="1.2"
        strokeLinecap="square"
      />
    </svg>
  )
}
