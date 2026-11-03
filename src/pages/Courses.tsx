import React from 'react';
import { ArrowRight, CheckCircle2, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';

const Courses = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-amber-50 text-blue-900">
      <Navbar />
      <main className="pt-32 pb-20">
        <section className="container max-w-4xl mx-auto px-6 mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Courses Overview</h1>
          <p className="text-lg text-blue-800 max-w-3xl mx-auto leading-relaxed">
            Browse the full catalogue of Innovators Serendipity Academy programs. Select any course below to view dates,
            modules, and enrollment options directly through our booking partner.
          </p>
        </section>

        <section className="container max-w-5xl mx-auto px-6">
          <div className="mb-8 overflow-hidden rounded-3xl bg-[#103b35] text-white shadow-xl">
            <div className="grid items-center gap-8 p-7 md:grid-cols-[1.25fr_0.75fr] md:p-10">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-300">New four-week programme</p>
                <h2 className="mt-3 text-3xl font-black md:text-4xl">Resilience for the Future™</h2>
                <p className="mt-4 max-w-2xl leading-relaxed text-white/75">
                  Four hours of live learning. Four weeks of experimentation. One personal resilience system you can
                  continue using long after the programme ends.
                </p>
                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/80">
                  <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-amber-300" /> Founding cohort €690</span>
                  <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-amber-300" /> Assessment and profile included</span>
                </div>
                <Button asChild className="mt-7 rounded-full bg-amber-300 text-[#103b35] hover:bg-amber-200">
                  <Link to="/resilience-for-the-future">Explore the programme <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </div>
              <Compass className="mx-auto hidden h-36 w-36 text-amber-300/80 md:block" strokeWidth={1.2} />
            </div>
          </div>

          <div className="w-full bg-white/90 backdrop-blur-xl border border-gray-100/70 rounded-3xl p-6 md:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.05)]">
            <div className="mb-6 text-left">
              <h2 className="text-2xl font-semibold text-blue-900 mb-1">All Available Courses</h2>
              <p className="text-sm text-gray-500">Powered by Butlerapp · Live updates refreshed automatically</p>
            </div>
            <div className="websail">
              <wscourselist
                className="ws-element"
                data-ftagsnot="intern"
                data-columns="course,place,price,from,to,info,infolink,remaining,booklink"
                data-fixed-columns="course,place,booklink"
              ></wscourselist>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Courses;
