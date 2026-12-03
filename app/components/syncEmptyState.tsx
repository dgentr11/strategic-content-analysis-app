"use client";

/**
 * SyncEmptyState
 * Animated SVG "line graph" shown on initial load before any sync has run.
 * Pure CSS/SVG animation — no dependencies.
 *
 * UTK brand colors:
 *   orange: #FF8200
 *   smokey gray: #58595B
 */
export default function SyncEmptyState({
  message = "Run a sync to load data",
  subMessage = "No data has been loaded yet. Trigger a sync to get started.",
}: {
  message?: string;
  subMessage?: string;
}) {
  // Trend line points (zigzag "upward" shape) across a 600x300 viewBox
  const linePath =
    "M12,232 L63,205 L114,218 L165,164 L216,184 L267,130 L318,150 L369,96 L420,116 L471,68 L522,82 L573,34";
  // Area fill = line path, dropped down to baseline, closed
  const areaPath = `${linePath} L573,260 L12,260 Z`;

  return (
    <div className="sync-empty">
      <div className="sync-empty__chart-wrap">
        <svg
          className="sync-empty__svg"
          width="600"
          height="300"
          viewBox="0 0 600 300"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Waiting for data sync"
        >
        <defs>
          <linearGradient id="syncAreaFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FF8200" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#FF8200" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="syncDotGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FF8200" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#FF8200" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Faint horizontal grid lines */}
        {[55, 96, 137, 178, 219].map((y) => (
          <line
            key={y}
            x1="12"
            y1={y}
            x2="588"
            y2={y}
            stroke="#E5E5E5"
            strokeWidth="1"
            strokeDasharray="3 5"
          />
        ))}
        {/* Baseline (solid) */}
        <line x1="12" y1="260" x2="588" y2="260" stroke="#D8D8D8" strokeWidth="1.5" />

        {/* Skeleton loading bars behind the line (data "warming up") */}
        {[36, 108, 180, 252, 324, 396, 468, 540].map((x, i) => (
          <rect
            key={x}
            className={`sync-bar sync-bar--${i}`}
            x={x}
            width="18"
            y="260"
            height="0"
            rx="3"
            fill="#58595B"
            opacity="0.12"
          />
        ))}

        {/* Area fill under the trend line */}
        <path className="sync-area" d={areaPath} fill="url(#syncAreaFill)" />

        {/* Animated trend line, self-drawing */}
        <path
          className="sync-line"
          d={linePath}
          stroke="#FF8200"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          pathLength="100"
        />

        {/* Data point markers along the line, popping in as the line reaches them */}
        {[
          [12, 232, 0],
          [63, 205, 1],
          [114, 218, 2],
          [165, 164, 3],
          [216, 184, 4],
          [267, 130, 5],
          [318, 150, 6],
          [369, 96, 7],
          [420, 116, 8],
          [471, 68, 9],
          [522, 82, 10],
          [573, 34, 11],
        ].map(([cx, cy, i]) => (
          <circle
            key={i}
            className={`sync-point sync-point--${i}`}
            cx={cx}
            cy={cy}
            r="4"
            fill="#ffffff"
            stroke="#FF8200"
            strokeWidth="2.5"
          />
        ))}

        {/* Glowing dot traveling the tip of the line like a live feed */}
        <circle className="sync-glow" r="15" fill="url(#syncDotGlow)" />
        <circle className="sync-leaddot" r="5" fill="#FF8200" />
        </svg>
      </div>

      <h3 className="sync-empty__title">{message}</h3>
      <p className="sync-empty__subtitle">{subMessage}</p>

      <style jsx>{`
        .sync-empty {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 64px 24px;
          text-align: center;
          width: 100%;
        }

        .sync-empty__chart-wrap {
          width: 100%;
          max-width: 600px;
          margin-bottom: 20px;
        }

        .sync-empty__svg {
          overflow: visible;
          display: block;
          width: 100%;
          height: auto;
        }

        .sync-empty__title {
          margin: 0;
          font-size: 1.15rem;
          font-weight: 600;
          color: #333333;
        }

        .sync-empty__subtitle {
          margin: 6px 0 0;
          font-size: 0.9rem;
          color: #8a8a8d;
          max-width: 320px;
        }

        /* Skeleton bars rising and gently breathing, staggered left to right */
        .sync-bar {
          transform-box: fill-box;
          transform-origin: bottom center;
          animation: sync-bar-rise 3.6s ease-in-out infinite;
        }
        .sync-bar--0 { animation-delay: 0s; }
        .sync-bar--1 { animation-delay: 0.15s; }
        .sync-bar--2 { animation-delay: 0.3s; }
        .sync-bar--3 { animation-delay: 0.45s; }
        .sync-bar--4 { animation-delay: 0.6s; }
        .sync-bar--5 { animation-delay: 0.75s; }
        .sync-bar--6 { animation-delay: 0.9s; }
        .sync-bar--7 { animation-delay: 1.05s; }

        @keyframes sync-bar-rise {
          0% { height: 0; y: 260px; opacity: 0.08; }
          45% { height: 115px; y: 145px; opacity: 0.18; }
          100% { height: 0; y: 260px; opacity: 0.08; }
        }

        /* Area fill fades in after the line draws, then loops */
        .sync-area {
          opacity: 0;
          animation: sync-area-fade 4s ease-in-out infinite;
        }

        @keyframes sync-area-fade {
          0%, 15% { opacity: 0; }
          55%, 85% { opacity: 1; }
          100% { opacity: 0; }
        }

        /* Line draws itself using pathLength-normalized dash trick */
        .sync-line {
          stroke-dasharray: 100;
          stroke-dashoffset: 100;
          animation: sync-line-draw 4s cubic-bezier(0.65, 0, 0.35, 1) infinite;
        }

        @keyframes sync-line-draw {
          0% { stroke-dashoffset: 100; }
          55% { stroke-dashoffset: 0; }
          85% { stroke-dashoffset: 0; opacity: 1; }
          95% { opacity: 0; }
          100% { stroke-dashoffset: 100; opacity: 0; }
        }

        /* Points pop in roughly as the line passes them, then fade with the line */
        .sync-point {
          opacity: 0;
          transform-box: fill-box;
          transform-origin: center;
          animation: sync-point-pop 4s ease-in-out infinite;
        }
        .sync-point--0 { animation-delay: 0s; }
        .sync-point--1 { animation-delay: 0.2s; }
        .sync-point--2 { animation-delay: 0.4s; }
        .sync-point--3 { animation-delay: 0.6s; }
        .sync-point--4 { animation-delay: 0.8s; }
        .sync-point--5 { animation-delay: 1s; }
        .sync-point--6 { animation-delay: 1.2s; }
        .sync-point--7 { animation-delay: 1.4s; }
        .sync-point--8 { animation-delay: 1.6s; }
        .sync-point--9 { animation-delay: 1.8s; }
        .sync-point--10 { animation-delay: 2s; }
        .sync-point--11 { animation-delay: 2.2s; }

        @keyframes sync-point-pop {
          0% { opacity: 0; transform: scale(0); }
          4% { opacity: 1; transform: scale(1.4); }
          8% { transform: scale(1); }
          78% { opacity: 1; transform: scale(1); }
          88% { opacity: 0; transform: scale(0.6); }
          100% { opacity: 0; transform: scale(0.6); }
        }

        /* Glowing lead dot + halo travel the exact line path, synced with the draw */
        .sync-leaddot,
        .sync-glow {
          offset-path: path(
            "M12,232 L63,205 L114,218 L165,164 L216,184 L267,130 L318,150 L369,96 L420,116 L471,68 L522,82 L573,34"
          );
          offset-rotate: 0deg;
          animation: sync-dot-travel 4s cubic-bezier(0.65, 0, 0.35, 1) infinite;
        }
        .sync-glow {
          animation-name: sync-glow-travel;
        }

        @keyframes sync-dot-travel {
          0% { offset-distance: 0%; opacity: 0; }
          3% { opacity: 1; }
          55% { offset-distance: 100%; opacity: 1; }
          85% { offset-distance: 100%; opacity: 1; }
          95% { opacity: 0; }
          100% { offset-distance: 100%; opacity: 0; }
        }

        @keyframes sync-glow-travel {
          0% { offset-distance: 0%; opacity: 0; transform: scale(0.8); }
          3% { opacity: 0.8; }
          55% { offset-distance: 100%; opacity: 0.8; transform: scale(1.1); }
          85% { offset-distance: 100%; opacity: 0.8; transform: scale(1.1); }
          95% { opacity: 0; }
          100% { offset-distance: 100%; opacity: 0; transform: scale(0.8); }
        }

        @media (prefers-reduced-motion: reduce) {
          .sync-bar,
          .sync-area,
          .sync-line,
          .sync-point,
          .sync-leaddot,
          .sync-glow {
            animation: none !important;
          }
          .sync-area { opacity: 1; }
          .sync-line { stroke-dashoffset: 0; }
          .sync-point { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
}
