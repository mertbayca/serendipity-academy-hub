import { memo } from 'react';

// Three small line studies for the audience, structure and outcome of a course.
export const DetailArt = memo(function DetailArt({ index }: { index: number }) {
  return (
    <svg className="detail-art" viewBox="0 0 120 90" fill="none" stroke="currentColor" strokeWidth=".95" aria-hidden="true">
      {Array.from({ length: 22 }, (_, i) => {
        const t = i / 21;
        if (index === 0) return <ellipse key={i} cx="60" cy="45" rx="41" ry="18" transform={`rotate(${150 * t - 75} 60 45)`} />;
        if (index === 1) return <rect key={i} x="26" y={12 + t * 32} width="68" height="34" rx="6" transform={`rotate(${46 * t - 23} 60 45)`} />;
        return <ellipse key={i} cx={41 + 38 * t} cy="45" rx="16" ry={32 + 8 * t} transform={`rotate(${90 * t - 45} ${41 + 38 * t} 45)`} />;
      })}
    </svg>
  );
});

// A full-width curve echoed from the portrait framing.
export const CourseWave = memo(function CourseWave() {
  return (
    <svg className="course-wave" viewBox="0 0 600 240" fill="none" stroke="currentColor" aria-hidden="true">
      {Array.from({ length: 40 }, (_, i) => (
        <path key={i} d={`M-10 ${50 + i * 3} C180 ${370 - i * 7} 300 ${-155 + i * 9} 630 ${90 + i * 2}`} />
      ))}
    </svg>
  );
});
