import { CourseData } from './booking/CourseData';
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import CourseCatalog from '@/components/booking/CourseCatalog';
import ScheduleTable from '@/components/booking/ScheduleTable';

const CoursesShowcaseSection = () => {
  return (
    <section id="courses" className="bg-gradient-to-b from-white via-blue-50/40 to-white py-24">
      <div className="container mx-auto max-w-6xl px-6">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-3 font-semibold uppercase tracking-widest text-blue-500">Upcoming Courses</p>
          <h2 className="mb-4 text-3xl font-bold text-blue-900 md:text-4xl">Learn With Innovators Serendipity Academy</h2>
          <p className="text-lg text-blue-800">
            Hands-on programmes that blend resilience, innovation, leadership and AI fluency. See what is running next
            and secure your place.
          </p>
        </div>

        <CourseData>
          <CourseCatalog lang="en" />

          <div className="mt-12">
            <ScheduleTable lang="en" />
          </div>
        </CourseData>

        <div className="mt-10 text-center">
          <Link to="/courses" className="inline-flex items-center gap-2 font-semibold text-blue-900 underline underline-offset-4">
            See all courses <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CoursesShowcaseSection;
