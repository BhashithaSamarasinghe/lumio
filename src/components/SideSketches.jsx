// Decorative study sketches in the empty space on both sides of the home page.
// They only show when the window is wide enough (see .side-sketches in index.css).

const drawings = {
  bulb: {
    viewBox: '0 0 100 130',
    path: 'M36 88c0-14-18-20-18-44a32 32 0 0 1 64 0c0 24-18 30-18 44ZM37 98h26M39 107h22M44 116h12M42 88V62l-8-10M58 88V62l8-10M42 62h16',
  },
  cap: {
    viewBox: '0 0 130 90',
    path: 'M65 8 6 34l59 26 59-26ZM30 45v24c20 14 50 14 70 0V45M65 34l46 8v26M111 68l-6 16h12Z',
  },
  notebook: {
    viewBox: '0 0 100 120',
    path: 'M20 8h66a6 6 0 0 1 6 6v92a6 6 0 0 1-6 6H20ZM36 8v104M12 24h16M12 42h16M12 60h16M12 78h16M12 96h16M50 32h28M50 46h28M50 60h18',
  },
  clip: {
    viewBox: '0 0 40 90',
    path: 'M28 26v40a9 9 0 0 1-18 0V20a13 13 0 0 1 26 0v48a17 17 0 0 1-34 0V30',
  },
  laptop: {
    viewBox: '0 0 130 90',
    path: 'M24 8h82a5 5 0 0 1 5 5v55H19V13a5 5 0 0 1 5-5ZM5 68h120l-6 13H11ZM54 68v5h22v-5M36 52l16-15 12 9 24-24M76 22h12v12',
  },
  chart: {
    viewBox: '0 0 110 100',
    path: 'M10 6v84h94M24 90V62h14v28M48 90V44h14v46M72 90V26h14v64',
  },
  calculator: {
    viewBox: '0 0 84 110',
    path: 'M14 6h56a7 7 0 0 1 7 7v84a7 7 0 0 1-7 7H14a7 7 0 0 1-7-7V13a7 7 0 0 1 7-7ZM18 18h48v18H18ZM18 48h10v10H18ZM37 48h10v10H37ZM56 48h10v10H56ZM18 66h10v10H18ZM37 66h10v10H37ZM56 66h10v28H56ZM18 84h29v10H18Z',
  },
  magnifier: {
    viewBox: '0 0 100 100',
    path: 'M40 8a32 32 0 1 0 0 64 32 32 0 0 0 0-64ZM63 63l7 7M73 66 66 73l20 20 7-7ZM22 40a18 18 0 0 1 18-18',
  },
  spark: { viewBox: '0 0 24 24', path: 'M12 2v20M2 12h20M5 5l14 14M19 5 5 19' },
  dots: {
    viewBox: '0 0 64 44',
    path: 'M4 4h0M22 4h0M40 4h0M58 4h0M4 22h0M22 22h0M40 22h0M58 22h0M4 40h0M22 40h0M40 40h0M58 40h0',
  },
}

// x and y are the middle of the drawing, as a percentage of that side. Width is in rem.
const left = [
  { name: 'dots', x: 76, y: 7, width: 3.5 },
  { name: 'bulb', x: 40, y: 20, width: 5.5, turn: -10 },
  { name: 'spark', x: 80, y: 30, width: 1.25 },
  { name: 'clip', x: 22, y: 41, width: 1.75, turn: 24 },
  { name: 'cap', x: 56, y: 53, width: 7.5, turn: -8 },
  { name: 'spark', x: 18, y: 64, width: 1 },
  { name: 'notebook', x: 45, y: 79, width: 5.5, turn: 10 },
  { name: 'spark', x: 82, y: 90, width: 1.25 },
]

const right = [
  { name: 'spark', x: 20, y: 9, width: 1.25 },
  { name: 'laptop', x: 54, y: 21, width: 7.5, turn: 7 },
  { name: 'clip', x: 80, y: 38, width: 1.75, turn: -20 },
  { name: 'spark', x: 20, y: 40, width: 1 },
  { name: 'calculator', x: 42, y: 54, width: 4.75, turn: -10 },
  { name: 'magnifier', x: 72, y: 69, width: 4.5, turn: 6 },
  { name: 'chart', x: 38, y: 85, width: 6, turn: -4 },
  { name: 'dots', x: 78, y: 92, width: 3.5 },
]

function Side({ side, sketches }) {
  return (
    <div className={`side-sketches side-sketches-${side}`} aria-hidden="true">
      {sketches.map(({ name, x, y, width, turn = 0 }) => (
        <svg
          className={`doodle sketch-${name}`}
          viewBox={drawings[name].viewBox}
          key={`${x}-${y}`}
          style={{
            left: `${x}%`,
            top: `${y}%`,
            width: `${width}rem`,
            transform: `translate(-50%, -50%) rotate(${turn}deg)`,
          }}
        >
          <path d={drawings[name].path} />
        </svg>
      ))}
    </div>
  )
}

function SideSketches() {
  return (
    <>
      <Side side="left" sketches={left} />
      <Side side="right" sketches={right} />
    </>
  )
}

export default SideSketches
