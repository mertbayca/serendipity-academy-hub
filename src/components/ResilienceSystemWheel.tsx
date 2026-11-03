import { resilienceDimensions } from '@/data/resilienceAssessment';

// A simple map of the system, with numbers matching the adjacent dimension list.
const pointOnCircle = (radius: number, angle: number) => {
  const radians = (angle * Math.PI) / 180;
  return [180 + radius * Math.cos(radians), 180 + radius * Math.sin(radians)];
};

const ResilienceSystemWheel = () => (
  <svg
    viewBox="0 0 360 360"
    role="img"
    aria-labelledby="resilience-wheel-title resilience-wheel-description"
    className="mx-auto w-full max-w-sm"
  >
    <title id="resilience-wheel-title">The Human Resilience System</title>
    <desc id="resilience-wheel-description">
      Ten connected dimensions around your personal resilience system, which supports fulfilment. The numbered list alongside the wheel names
      each dimension. This diagram shows the framework, not assessment scores.
    </desc>
    {resilienceDimensions.map((dimension, index) => {
      const start = -108 + index * 36;
      const end = start + 36;
      const outerStart = pointOnCircle(168, start);
      const outerEnd = pointOnCircle(168, end);
      const innerStart = pointOnCircle(102, start);
      const innerEnd = pointOnCircle(102, end);
      const [labelX, labelY] = pointOnCircle(136, start + 18);

      return (
        <g key={dimension.id}>
          <path
            d={`M ${outerStart} A 168 168 0 0 1 ${outerEnd} L ${innerEnd} A 102 102 0 0 0 ${innerStart} Z`}
            fill={dimension.accent}
            stroke="#f7f4ed"
            strokeWidth="4"
          />
          <circle cx={labelX} cy={labelY} r="17" fill="#f7f4ed" />
          <text x={labelX} y={labelY} dy="0.35em" textAnchor="middle" fill="#102f3e" fontSize="13" fontWeight="700">
            {String(index + 1).padStart(2, '0')}
          </text>
        </g>
      );
    })}
    <circle cx="180" cy="180" r="94" fill="#eae4d7" />
    <text x="180" y="136" textAnchor="middle" fill="#8d5e28" fontSize="12" letterSpacing="3">YOUR</text>
    <text x="180" y="160" textAnchor="middle" fill="#102f3e" fontSize="19" fontWeight="700">RESILIENCE</text>
    <text x="180" y="182" textAnchor="middle" fill="#102f3e" fontSize="19" fontWeight="700">SYSTEM</text>
    <text x="180" y="204" textAnchor="middle" fill="#8d5e28" fontSize="10" letterSpacing="1.5">↓ SUPPORTS ↓</text>
    <text x="180" y="224" textAnchor="middle" fill="#245b45" fontSize="14" fontWeight="700" letterSpacing="1">FULFILMENT</text>
  </svg>
);

export default ResilienceSystemWheel;
