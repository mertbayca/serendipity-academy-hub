import { Globe2, Lock, Mail, Users } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CourseCatalog from '@/components/booking/CourseCatalog';
import ScheduleTable from '@/components/booking/ScheduleTable';

const promises = [
  { icon: Globe2, title: 'Live and online', text: 'Interactive sessions you can join from anywhere.' },
  { icon: Users, title: 'Practitioners, not theorists', text: 'Taught by leaders who have done the work.' },
  { icon: Lock, title: 'Simple, secure booking', text: 'Book in a minute with instant confirmation.' },
];

const Courses = () => {

  return (
    <div className="min-h-screen bg-[#f7f5f0] text-slate-900">
      <Navbar />
      <main className="pb-24 pt-32">
        <section className="container mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-blue-700">Courses & programmes</p>
            <h1 className="mt-4 text-4xl font-black leading-[1.05] md:text-6xl">
              Live learning for people leading through change.
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-600 md:text-xl">
              Short, focused programmes on resilience, innovation, AI and ethical leadership. Practical from the first
              session, built around your real challenges.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {promises.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex gap-3 rounded-2xl bg-white/70 p-4">
                <Icon className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" />
                <div>
                  <p className="font-semibold">{title}</p>
                  <p className="text-sm text-slate-600">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="container mx-auto mt-12 max-w-6xl px-6">
          <CourseCatalog lang="en" />
        </section>

        <section id="dates" className="container mx-auto mt-16 max-w-6xl scroll-mt-24 px-6">
          <ScheduleTable lang="en" />
        </section>

        <section className="container mx-auto mt-16 max-w-6xl px-6">
          <div className="flex flex-col items-start justify-between gap-6 rounded-[1.75rem] bg-[#0b1f33] p-8 text-white md:flex-row md:items-center md:p-10">
            <div>
              <h2 className="text-2xl font-black md:text-3xl">Want this for your whole team?</h2>
              <p className="mt-2 max-w-xl text-white/70">
                Tell us what your team needs and we will discuss a private cohort shaped around your organisation's
                challenges.
              </p>
            </div>
            <a
              href="mailto:office@innovators-serendipity.com?subject=Private%20team%20cohort"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-amber-300 px-6 py-3 font-bold text-[#0b1f33] transition hover:bg-amber-200"
            >
              <Mail className="h-4 w-4" /> Talk to us
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Courses;
