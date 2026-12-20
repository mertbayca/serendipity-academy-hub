import { createContext, useContext } from 'react';
import type { Course, CourseId } from '@/data/courses';

export const CourseContext = createContext<Course[] | null>(null);

export function useCourses() {
  const courses = useContext(CourseContext);
  if (!courses) throw new Error('Course content requires CourseData.');
  return courses;
}

export const useCourse = (id: CourseId) => useCourses().find((course) => course.id === id)!;

export const BOOKING_ANCHOR = 'book';

/** Move focus as well as the viewport to the booking controls. */
export function scrollToBooking() {
  const panel = document.getElementById(BOOKING_ANCHOR);
  panel?.focus({ preventScroll: true });
  panel?.scrollIntoView({ block: 'start' });
}
