import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { ArrowRight, Download, Loader2, CheckCircle } from 'lucide-react';

const Blog = () => {
  useEffect(() => {
    document.title = 'Insights & Resources | Innovators Serendipity Academy';
  }, []);

  const [notifyEmail, setNotifyEmail] = useState('');
  const [notifySubmitting, setNotifySubmitting] = useState(false);
  const [notifyDone, setNotifyDone] = useState(false);

  const handleNotify = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotifySubmitting(true);
    try {
      await fetch('https://formsubmit.co/ajax/office@innovators-serendipity.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          email: notifyEmail,
          _subject: 'New Dispatch Subscriber',
          _captcha: 'false',
          _template: 'table',
          Source: 'Blog — next issue notify',
        }),
      });
    } catch { /* silently continue */ } finally {
      setNotifySubmitting(false);
      setNotifyDone(true);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />

      {/* ── MASTHEAD ─────────────────────────────────────────────────── */}
      <header className="pt-28 pb-0 bg-[#0c1220] text-white overflow-hidden">
        {/* Fine grid overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative">
          {/* Big editorial headline */}
          <div className="pb-16">
            <h1 className="text-6xl md:text-8xl lg:text-[9rem] font-black leading-none tracking-tight uppercase">
              <span className="block text-white">The</span>
              <span
                className="block"
                style={{
                  WebkitTextStroke: '2px rgba(255,255,255,0.25)',
                  color: 'transparent',
                }}
              >
                Dispatch
              </span>
            </h1>
            <div className="mt-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <p className="text-gray-400 text-lg max-w-lg leading-relaxed">
                Frameworks, guides, and hard questions from the Academy's work with senior leaders. Free to read. Worth your time.
              </p>
              <div className="flex-shrink-0 text-right">
                <p className="text-xs font-mono text-gray-600 uppercase tracking-widest">2 guides available</p>
                <p className="text-xs font-mono text-gray-700 mt-1">↓ scroll to read</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom angled cut */}
        <div className="relative h-16 bg-[#0c1220]">
          <svg viewBox="0 0 1440 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute bottom-0 w-full block">
            <path d="M0 64 L1440 0 L1440 64 Z" fill="white" />
          </svg>
        </div>
      </header>

      {/* ── ISSUE LABEL ──────────────────────────────────────────────── */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-16 pb-4 flex items-center gap-4">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-gray-400">In this issue</span>
          <div className="flex-1 border-t border-gray-200" />
          <span className="text-xs font-mono text-gray-400">2 pieces</span>
        </div>
      </div>

      {/* ── POST 01 ──────────────────────────────────────────────────── */}
      <article className="bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 pb-0">
          <Link to="/resources/ai-and-people" className="group block">
            <div className="grid lg:grid-cols-5 border border-gray-200 overflow-hidden hover:border-blue-300 transition-colors duration-300">

              {/* Colored panel */}
              <div className="lg:col-span-2 bg-gradient-to-br from-blue-600 to-indigo-700 p-10 lg:p-12 flex flex-col justify-between min-h-[320px] relative overflow-hidden">
                {/* Giant decorative number */}
                <span
                  className="absolute -bottom-6 -right-4 text-[11rem] font-black leading-none select-none pointer-events-none"
                  style={{ color: 'rgba(255,255,255,0.07)' }}
                >
                  01
                </span>
                <div>
                  <span className="inline-block text-xs font-mono text-blue-200 uppercase tracking-[0.25em] border border-blue-400/40 px-3 py-1 mb-8">
                    AI · Leadership
                  </span>
                  <p className="text-white/60 text-sm font-mono uppercase tracking-widest">Free Guide</p>
                </div>
                <div className="flex items-center gap-2 text-blue-200 text-sm font-semibold group-hover:text-white transition-colors mt-8">
                  <Download className="w-4 h-4" />
                  <span>Read &amp; Download</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>

              {/* Content panel */}
              <div className="lg:col-span-3 p-10 lg:p-14 flex flex-col justify-between bg-white group-hover:bg-gray-50 transition-colors duration-300">
                <div>
                  <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-6">No. 01</p>
                  <h2 className="text-3xl md:text-4xl font-black text-gray-900 leading-tight mb-6 group-hover:text-blue-700 transition-colors">
                    AI and People: How to Decide Who Does What
                  </h2>
                  <p className="text-gray-500 text-[15px] leading-relaxed mb-8 max-w-lg">
                    AI adoption is already underway inside your organisation — with or without senior sponsorship. The question is no longer whether to engage. It is where it adds value, and where it quietly erodes it. Two failure modes recur. Both are expensive.
                  </p>
                  <blockquote className="border-l-2 border-blue-500 pl-5 text-gray-600 italic text-sm leading-relaxed">
                    "The leaders who deploy AI well share a single habit. They spend at least an hour a week using it themselves on real work."
                  </blockquote>
                </div>
                <div className="mt-10 pt-8 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-xs font-mono text-gray-400">6-page guide · Practical framework · Week-one checklist</span>
                  <ArrowRight className="w-5 h-5 text-gray-300 group-hover:text-blue-600 transition-colors" />
                </div>
              </div>
            </div>
          </Link>
        </div>
      </article>

      {/* ── DIVIDER ──────────────────────────────────────────────────── */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6 flex items-center gap-4">
          <div className="flex-1 border-t border-gray-100" />
          <span className="text-xs font-mono text-gray-300 uppercase tracking-widest">also in this issue</span>
          <div className="flex-1 border-t border-gray-100" />
        </div>
      </div>

      {/* ── POST 02 ──────────────────────────────────────────────────── */}
      <article className="bg-white pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <Link to="/resources/innovation-audit" className="group block">
            <div className="grid lg:grid-cols-5 border border-gray-200 overflow-hidden hover:border-slate-400 transition-colors duration-300">

              {/* Content panel — left this time */}
              <div className="lg:col-span-3 p-10 lg:p-14 flex flex-col justify-between bg-white group-hover:bg-slate-50 transition-colors duration-300 order-2 lg:order-1">
                <div>
                  <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-6">No. 02</p>
                  <h2 className="text-3xl md:text-4xl font-black text-gray-900 leading-tight mb-6 group-hover:text-slate-700 transition-colors">
                    The Innovation Audit: What Senior Leaders Need to Ask, and Rarely Do
                  </h2>
                  <p className="text-gray-500 text-[15px] leading-relaxed mb-8 max-w-lg">
                    Innovation has never ranked higher as a strategic priority. The readiness to execute has rarely been lower. Six audit chapters — six questions most leadership teams have never put to themselves honestly.
                  </p>
                  <blockquote className="border-l-2 border-slate-700 pl-5 text-gray-600 italic text-sm leading-relaxed">
                    "If every initiative in your pipeline would have been approved five years ago, your organisation is optimising. The audit starts there."
                  </blockquote>
                </div>
                <div className="mt-10 pt-8 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-xs font-mono text-gray-400">8-page guide · Six audit chapters · Immediate actions</span>
                  <ArrowRight className="w-5 h-5 text-gray-300 group-hover:text-slate-700 transition-colors" />
                </div>
              </div>

              {/* Colored panel — right this time */}
              <div className="lg:col-span-2 bg-gradient-to-br from-slate-800 to-slate-900 p-10 lg:p-12 flex flex-col justify-between min-h-[320px] relative overflow-hidden order-1 lg:order-2">
                <span
                  className="absolute -bottom-6 -left-4 text-[11rem] font-black leading-none select-none pointer-events-none"
                  style={{ color: 'rgba(255,255,255,0.07)' }}
                >
                  02
                </span>
                <div>
                  <span className="inline-block text-xs font-mono text-slate-400 uppercase tracking-[0.25em] border border-slate-600 px-3 py-1 mb-8">
                    Innovation · Leadership
                  </span>
                  <p className="text-white/40 text-sm font-mono uppercase tracking-widest">Free Guide</p>
                </div>
                <div className="flex items-center gap-2 text-slate-400 text-sm font-semibold group-hover:text-white transition-colors mt-8">
                  <Download className="w-4 h-4" />
                  <span>Read &amp; Download</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>

            </div>
          </Link>
        </div>
      </article>

      {/* ── MORE COMING ──────────────────────────────────────────────── */}
      <section className="bg-[#0c1220] text-white py-24 relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative">
          <div className="border-t border-white/10 mb-12" />
          <div className="grid md:grid-cols-2 gap-12 items-end">
            <div>
              <p className="text-xs font-mono text-gray-600 uppercase tracking-[0.3em] mb-6">Next issue</p>
              <h2
                className="text-5xl md:text-7xl font-black leading-none uppercase"
                style={{ WebkitTextStroke: '1.5px rgba(255,255,255,0.2)', color: 'transparent' }}
              >
                More on
                <br />
                the way
              </h2>
            </div>
            <div>
              <p className="text-gray-500 leading-relaxed mb-8">
                New guides and perspectives are in the works. Leave your email and we'll let you know when the next one is out.
              </p>
              {notifyDone ? (
                <div className="flex items-center gap-3 text-green-400 font-medium">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" />
                  <span>You're on the list. We'll be in touch.</span>
                </div>
              ) : (
                <form onSubmit={handleNotify} className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    value={notifyEmail}
                    onChange={(e) => setNotifyEmail(e.target.value)}
                    placeholder="your@email.com"
                    required
                    className="flex-1 bg-white/5 border border-white/15 text-white placeholder:text-gray-600 px-5 h-12 text-sm focus:outline-none focus:border-white/40 transition-colors"
                  />
                  <button
                    type="submit"
                    disabled={notifySubmitting}
                    className="flex items-center justify-center gap-2 h-12 px-7 bg-white text-gray-900 text-sm font-semibold hover:bg-gray-100 transition-colors disabled:opacity-60 flex-shrink-0"
                  >
                    {notifySubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <>Notify me <ArrowRight className="w-4 h-4" /></>}
                  </button>
                </form>
              )}
            </div>
          </div>
          <div className="border-t border-white/10 mt-12" />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Blog;
