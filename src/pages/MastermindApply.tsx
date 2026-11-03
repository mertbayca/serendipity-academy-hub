import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { MastermindInterestForm } from '@/components/MastermindInterestForm';
import { Award, Users, Calendar, TrendingUp, CheckCircle2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const MastermindApply = () => (
  <div className="min-h-screen bg-white">
    <Navbar />

    {/* Hero */}
    <section className="relative pt-32 pb-24 bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800 text-white overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <img
          src="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1920&q=80"
          alt="Business meeting"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-500 rounded-full blur-3xl"></div>
      </div>
      <div className="absolute inset-0" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }}></div>

      <div className="container max-w-5xl mx-auto px-6 relative z-10 text-center">
        <Badge className="mb-6 bg-blue-500/20 text-blue-300 border-blue-400/30 px-4 py-1.5">
          12-month Mastermind Groups
        </Badge>
        <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
          Apply to the <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">Mastermind</span>
        </h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed">
          A small, curated group of senior leaders committed to real growth — in business and in life. Applications close <strong className="text-white">May 31, 2026</strong>.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-3">
            <Award className="w-5 h-5 text-blue-300 flex-shrink-0" />
            <div className="text-left">
              <div className="text-white font-semibold text-sm">EDUQUA Certified</div>
              <div className="text-xs text-gray-400">Swiss Quality</div>
            </div>
          </div>
          <div className="flex items-center justify-center gap-3">
            <Users className="w-5 h-5 text-indigo-300 flex-shrink-0" />
            <div className="text-left">
              <div className="text-white font-semibold text-sm">6 Seats</div>
              <div className="text-xs text-gray-400">Per Group</div>
            </div>
          </div>
          <div className="flex items-center justify-center gap-3">
            <Calendar className="w-5 h-5 text-purple-300 flex-shrink-0" />
            <div className="text-left">
              <div className="text-white font-semibold text-sm">June 2026</div>
              <div className="text-xs text-gray-400">Start Date</div>
            </div>
          </div>
          <div className="flex items-center justify-center gap-3">
            <TrendingUp className="w-5 h-5 text-amber-300 flex-shrink-0" />
            <div className="text-left">
              <div className="text-white font-semibold text-sm">12 Months</div>
              <div className="text-xs text-gray-400">Transformation</div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0" style={{ marginBottom: '-1px' }}>
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full block">
          <path d="M0 80L1440 80L1440 40C1200 70 960 80 720 80C480 80 240 50 0 40Z" fill="white"/>
        </svg>
      </div>
    </section>

    {/* Form + Info */}
    <section className="py-20 bg-white">
      <div className="container max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Left – What you're applying for */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">What you're joining</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                The Innovators Serendipity Academy Mastermind is a 12-month peer leadership experience for senior professionals who want to grow — without pretending everything is fine.
              </p>
            </div>

            <div className="space-y-4">
              {[
                { title: 'Monthly group sessions', desc: 'Half-day deep dives with 5 peers who challenge and support you.' },
                { title: '1:1 Chair coaching', desc: '2 hours per month of focused coaching with an experienced Chair.' },
                { title: 'Curated peer matching', desc: 'Matched by mindset, background, and ambition — not just industry.' },
                { title: 'A confidential space', desc: 'What is shared in the Mastermind stays in the Mastermind.' },
                { title: 'Real accountability', desc: 'Structured follow-through between sessions so intentions become actions.' },
              ].map((item, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center mt-0.5">
                    <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <span className="font-semibold text-gray-900">{item.title} — </span>
                    <span className="text-gray-600">{item.desc}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 text-white">
              <p className="text-lg font-medium leading-relaxed text-gray-200 mb-4">
                "The most honest conversations I've had about leadership happened in my Mastermind group."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-500/30 flex items-center justify-center">
                  <Users className="w-5 h-5 text-blue-300" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">Mastermind Member</div>
                  <div className="text-xs text-gray-400">Cohort 2024</div>
                </div>
              </div>
            </div>

            <p className="text-sm text-gray-500">
              After submitting, we'll reach out within 48 hours to schedule a short conversation. Spots are limited to 6 per group.
            </p>
          </div>

          {/* Right – Form */}
          <div className="bg-gray-50 rounded-2xl border border-gray-200 p-8 shadow-sm sticky top-28">
            <MastermindInterestForm language="en" />
          </div>

        </div>
      </div>
    </section>

    <Footer />
  </div>
);

export default MastermindApply;
