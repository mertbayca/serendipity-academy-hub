import { useLocation } from 'react-router-dom';
import { CourseContext } from './useCourses';
import { ReactNode, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { readCourses } from '@/data/courseSettings';
import { type Course, createCourses, programmes } from '@/data/courses';

const descriptionsOnly: Course[] = programmes.map((programme) => ({ ...programme, status: 'pending' }));

// Refresh when visitors return to an open tab and while a course page stays open.
// Avoid showing old checkout links if the server cannot confirm availability.
export function CourseData({ children }: { children: ReactNode }) {
  const { data, isError, refetch, isFetching } = useQuery({
    queryKey: ['course-settings'],
    queryFn: readCourses,
    retry: 1,
    refetchInterval: 60000,
    refetchOnWindowFocus: 'always',
    structuralSharing: false,
  });
  useEffect(() => {
    const reload = () => {
      void refetch();
    };
    window.addEventListener('storage', reload);
    return () => window.removeEventListener('storage', reload);
  }, [refetch]);
  const de = useLocation().pathname.endsWith('/de');
  // Descriptions and links are available in the initial HTML. Only the
  // current catalogue response can enable prices, dates and checkout.
  return (
    <CourseContext.Provider value={data && !isError ? createCourses(data.courses) : descriptionsOnly}>
      {isError && (
        <div role="alert" className="bg-amber-50 px-4 pb-5 pt-20 text-center text-amber-950">
          {de ? 'Termine und Buchungen sind vorübergehend nicht verfügbar.' : 'Dates and bookings are temporarily unavailable.'}
          <button className="ml-2 underline" disabled={isFetching} onClick={() => void refetch()}>
            {de ? 'Erneut versuchen' : 'Try again'}
          </button>
        </div>
      )}
      {children}
    </CourseContext.Provider>
  );
}
