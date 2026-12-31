/** Line drawings for the launchers' choice cards. All decorative: the card's label names the choice. */

/** The Plough, handle to bowl, in a 96 × 44 box. */
const PLOUGH: [number, number, number][] = [
  [8, 13, 2.1],
  [25, 9.5, 2.2],
  [38, 16, 2.3],
  [52, 21.5, 1.7],
  [57, 36, 2],
  [82, 35, 1.9],
  [86, 17.5, 2.4],
];
const PLOUGH_LINES = "8,13 25,9.5 38,16 52,21.5 57,36 82,35 86,17.5 52,21.5";
/** Field stars, the same in both drawings. */
const FIELD: [number, number][] = [
  [16, 33],
  [32, 39],
  [68, 8],
  [70, 26],
  [44, 4],
];

/** The same stars with or without their lines, so only the lines differ. */
export function LinesGlyph({ lines }: { lines: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 96 44" className="h-full w-full">
      {lines ? (
        <polyline
          points={PLOUGH_LINES}
          fill="none"
          stroke="currentColor"
          strokeOpacity={0.6}
          strokeWidth={1}
          strokeLinejoin="round"
        />
      ) : null}
      {FIELD.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={0.7} fill="currentColor" fillOpacity={0.5} />
      ))}
      {PLOUGH.map(([x, y, r]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="currentColor" />
      ))}
    </svg>
  );
}

/** Four lettered options, one marked; or a field with a caret and its suggestions. */
export function AnswerGlyph({ choices }: { choices: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 96 44" className="h-full w-full">
      {choices ? (
        ["A", "B", "C", "D"].map((letter, i) => {
          const x = i % 2 ? 50 : 6;
          const y = i < 2 ? 4 : 24;
          const on = i === 1;
          return (
            <g key={letter}>
              <rect
                x={x}
                y={y}
                width={40}
                height={16}
                rx={4}
                fill="currentColor"
                fillOpacity={on ? 0.22 : 0.05}
                stroke="currentColor"
                strokeOpacity={on ? 0.9 : 0.35}
              />
              <text
                x={x + 8}
                y={y + 11}
                fontSize={8}
                fill="currentColor"
                className="font-[family-name:var(--font-mono)]"
              >
                {letter}
              </text>
              <line
                x1={x + 18}
                x2={x + (i === 2 ? 34 : 30)}
                y1={y + 8}
                y2={y + 8}
                stroke="currentColor"
                strokeOpacity={0.5}
                strokeWidth={1.5}
                strokeLinecap="round"
              />
            </g>
          );
        })
      ) : (
        <>
          <rect
            x={6}
            y={4}
            width={84}
            height={17}
            rx={4.5}
            fill="currentColor"
            fillOpacity={0.08}
            stroke="currentColor"
            strokeOpacity={0.9}
          />
          <text
            x={13}
            y={15.5}
            fontSize={8.5}
            fill="currentColor"
            className="font-[family-name:var(--font-mono)]"
          >
            Ori
          </text>
          <line x1={30.5} x2={30.5} y1={8} y2={17} stroke="currentColor" strokeWidth={1.4} />
          {[28.5, 36.5].map((y, i) => (
            <line
              key={y}
              x1={13}
              x2={i ? 44 : 56}
              y1={y}
              y2={y}
              stroke="currentColor"
              strokeOpacity={0.4}
              strokeWidth={1.5}
              strokeLinecap="round"
            />
          ))}
        </>
      )}
    </svg>
  );
}
