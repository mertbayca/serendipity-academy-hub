import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Download, CheckCircle, ArrowRight } from 'lucide-react';
import { deliverResource } from '@/services/resourceDelivery';

const PDF_URL = 'https://www.innovators-serendipity.com/resources/innovation-audit-guide.pdf';

const chapters = [
  { num: '01', title: 'The Measurement Problem' },
  { num: '02', title: 'Who Can Actually Say No' },
  { num: '03', title: 'The Honesty Gap' },
  { num: '04', title: 'Why the Same Mistakes Keep Happening' },
  { num: '05', title: 'The Leader as the Constraint' },
  { num: '06', title: 'The SPEED Methodology' },
];

const DownloadForm = ({
  name, setName, email, setEmail, submitted, handleSubmit, pdfUrl,
}: {
  name: string; setName: (v: string) => void;
  email: string; setEmail: (v: string) => void;
  submitted: boolean;
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  pdfUrl: string;
}) => (
  <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
    <div className="h-1.5 bg-gradient-to-r from-slate-600 to-blue-600" />
    <div className="p-8 lg:p-10">
      {submitted ? (
        <div className="text-center py-4">
          <CheckCircle className="w-14 h-14 text-green-500 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">Check your inbox</h3>
          <p className="text-gray-500 text-sm mb-8 leading-relaxed">
            The guide is on its way to <strong className="text-gray-700">{email}</strong>. Download it straight away below.
          </p>
          <a href={pdfUrl} download>
            <Button size="lg" className="w-full bg-slate-800 hover:bg-slate-900 text-white font-semibold rounded-xl h-12">
              <Download className="w-4 h-4 mr-2" />
              Download Now
            </Button>
          </a>
        </div>
      ) : (
        <>
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-3">Free guide — instant access</p>
          <h3 className="text-xl font-bold text-gray-900 mb-1 leading-snug">Get the guide</h3>
          <p className="text-gray-500 text-sm mb-8">Enter your details and we'll send it straight to your inbox.</p>
          <form onSubmit={handleSubmit} className="space-y-5">
            <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
            <div>
              <Label htmlFor="name" className="text-gray-700 font-medium text-sm mb-2 block">Your name</Label>
              <Input
                id="name"
                name="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Smith"
                required
                className="w-full h-12 text-base px-4"
              />
            </div>
            <div>
              <Label htmlFor="email" className="text-gray-700 font-medium text-sm mb-2 block">Work email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jane@company.com"
                required
                className="w-full h-12 text-base px-4"
              />
            </div>
            <Button
              type="submit"
              size="lg"
              className="w-full bg-slate-800 hover:bg-slate-900 text-white font-semibold rounded-xl h-12 text-base"
            >
              <Download className="w-4 h-4 mr-2" />Send Me the Guide
            </Button>
            <p className="text-xs text-gray-400 text-center leading-relaxed">
              Free. No spam. Occasional updates from the Academy — unsubscribe any time.
            </p>
          </form>
        </>
      )}
    </div>
  </div>
);

const InnovationAuditGuide = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.title = 'The Innovation Audit: What Senior Leaders Need to Ask | Innovators Serendipity Academy';

    const setMeta = (name: string, content: string, property?: boolean) => {
      const attr = property ? 'property' : 'name';
      let el = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('description', 'A six-chapter audit framework for senior leaders. Uncover what is really limiting your organisation\'s innovation capability. Free guide from Innovators Serendipity Academy.');
    setMeta('og:title', 'The Innovation Audit: What Senior Leaders Need to Ask, and Rarely Do', true);
    setMeta('og:description', 'Six hard questions that reveal where your organisation\'s innovation capability is actually breaking down. Free leadership guide.', true);
    setMeta('og:type', 'article', true);
    setMeta('og:url', 'https://www.innovators-serendipity.com/resources/innovation-audit', true);

    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: 'The Innovation Audit: What Senior Leaders Need to Ask, and Rarely Do',
      description: 'A six-chapter audit framework for senior leaders to uncover what is really limiting their organisation\'s innovation capability.',
      publisher: { '@type': 'Organization', name: 'Innovators Serendipity Academy', url: 'https://www.innovators-serendipity.com' },
      author: { '@type': 'Organization', name: 'Innovators Serendipity Academy' },
      url: 'https://www.innovators-serendipity.com/resources/innovation-audit',
    };

    let script = document.querySelector('script[data-page="innovation-audit-guide"]') as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.setAttribute('type', 'application/ld+json');
      script.setAttribute('data-page', 'innovation-audit-guide');
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(jsonLd);
    return () => { script?.remove(); };
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    setSubmitted(true);

    // Delivery runs independently; access to the guide is always immediate.
    void deliverResource({
      name,
      email,
      resource: 'innovation-audit',
      website: String(formData.get('website') ?? ''),
    }).catch(() => undefined);
  };

  const formProps = { name, setName, email, setEmail, submitted, handleSubmit, pdfUrl: PDF_URL };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero — two-column on large screens */}
      <section className="relative pt-28 pb-0 bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-10 w-80 h-80 bg-blue-500 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-10 w-96 h-96 bg-indigo-500 rounded-full blur-3xl" />
        </div>
        <div className="absolute inset-0" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} />

        <div className="container max-w-6xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center pb-20 lg:pb-28">

            {/* Left — copy */}
            <div className="pt-8">
              <Badge className="mb-6 bg-white/10 text-gray-300 border-white/20 px-4 py-1.5">
                Free Leadership Guide
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                The{' '}
                <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                  Innovation Audit
                </span>
              </h1>
              <p className="text-xl text-gray-300 leading-relaxed mb-4">
                What senior leaders need to ask — and rarely do.
              </p>
              <p className="text-gray-400 leading-relaxed mb-10">
                Innovation has never ranked higher as a strategic priority. The readiness to execute has rarely been lower. This guide goes looking for the real reasons — and they are almost never the ones that appear in post-mortems.
              </p>
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <span className="w-8 h-px bg-gray-600" />
                <span>8-page guide · Six audit chapters · Free</span>
              </div>
            </div>

            {/* Right — document graphic */}
            <div className="hidden lg:flex items-center justify-center pt-8">
              <div className="relative">
                {/* Shadow stack */}
                <div className="absolute inset-0 translate-x-3 translate-y-3 bg-white/5 rounded-2xl" />
                <div className="absolute inset-0 translate-x-1.5 translate-y-1.5 bg-white/8 rounded-2xl" />
                {/* Main document card */}
                <div className="relative w-72 bg-white rounded-2xl overflow-hidden shadow-2xl">
                  {/* Document top bar */}
                  <div className="bg-gradient-to-br from-slate-800 to-slate-900 px-6 pt-8 pb-10">
                    <p className="text-slate-400 text-xs font-semibold uppercase tracking-widest mb-3">Innovators Serendipity Academy</p>
                    <p className="text-white font-bold text-lg leading-snug mb-1">The Innovation Audit</p>
                    <p className="text-slate-400 text-sm leading-snug">What senior leaders need to ask, and rarely do.</p>
                  </div>
                  {/* Chapter list */}
                  <div className="px-6 py-5 bg-white space-y-0 divide-y divide-gray-100">
                    {['01', '02', '03', '04', '05', '06'].map((num) => (
                      <div key={num} className="flex items-center gap-3 py-2.5">
                        <span className="text-xs font-bold text-gray-300 font-mono w-5 flex-shrink-0">{num}</span>
                        <div className="h-2 rounded-full bg-gray-200 flex-1" />
                      </div>
                    ))}
                  </div>
                  {/* Footer */}
                  <div className="px-6 pb-5 bg-white border-t border-gray-100 pt-4 flex items-center justify-between">
                    <div className="h-2 w-16 bg-gray-200 rounded-full" />
                    <div className="flex gap-1">
                      {[0,1,2].map(i => <div key={i} className="w-1.5 h-1.5 rounded-full bg-gray-300" />)}
                    </div>
                  </div>
                </div>
                {/* Floating badge */}
                <div className="absolute -bottom-3 -right-3 bg-slate-700 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                  Free Download
                </div>
              </div>
            </div>

          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0" style={{ marginBottom: '-1px' }}>
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full block">
            <path d="M0 80L1440 80L1440 40C1200 70 960 80 720 80C480 80 240 50 0 40Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Body — two-column */}
      <section className="py-20 bg-white">
        <div className="container max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-start">

            {/* Left — marketing body */}
            <div className="lg:pt-24">
              <h2 className="text-2xl font-bold text-gray-900 mb-5">
                Most innovation audits look at the wrong things.
              </h2>
              <p className="text-gray-600 leading-relaxed mb-5">
                The typical innovation dashboard tracks inputs — R&D spend, headcount, patents filed. These numbers are real. They tell leadership almost nothing about whether the organisation is getting better at creating value from new ideas.
              </p>
              <p className="text-gray-600 leading-relaxed mb-5">
                The more consequential measurement is about decisions. How many ideas that challenged the core business — rather than extended it — made it through the organisation's filters and received meaningful resources in the past three years? In most large companies, the answer is very few.
              </p>
              <p className="text-gray-600 leading-relaxed mb-10">
                This guide asks the questions that surface where the real constraint is. In most organisations, it is not the market, the budget, or the talent. It starts somewhere else entirely.
              </p>

              <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-5">Six chapters</h3>
              <div className="space-y-3 mb-12">
                {chapters.map((ch) => (
                  <div key={ch.num} className="flex items-center gap-4 py-3.5 border-b border-gray-100 last:border-0">
                    <span className="text-xs font-bold text-gray-300 font-mono w-6 flex-shrink-0">{ch.num}</span>
                    <span className="text-gray-800 font-medium text-[15px]">{ch.title}</span>
                  </div>
                ))}
              </div>

              <blockquote className="border-l-4 border-slate-800 pl-6 py-2">
                <p className="text-gray-700 font-medium leading-relaxed italic mb-2">
                  "When you look at the last 12 months — not the strategy decks, not the initiative names, but the actual decisions your organisation made about innovation and the ones it avoided — what do you see?"
                </p>
                <cite className="text-sm text-gray-500 not-italic">— Innovators Serendipity Academy</cite>
              </blockquote>
            </div>

            {/* Right — sticky form (desktop) */}
            <div className="lg:sticky lg:top-8">
              <DownloadForm {...formProps} />
              <div className="mt-8 pt-8 border-t border-gray-100">
                <p className="text-xs text-gray-500 font-semibold uppercase tracking-widest mb-4">Also from the Academy</p>
                <div className="space-y-3">
                  <a href="/mastermind" className="flex items-center justify-between p-4 rounded-xl border border-gray-200 hover:border-slate-400 hover:bg-slate-50 transition-colors group">
                    <span className="text-sm font-medium text-gray-700 group-hover:text-slate-800">Mastermind Groups</span>
                    <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-slate-600" />
                  </a>
                  <a href="/innovator-assessment" className="flex items-center justify-between p-4 rounded-xl border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-colors group">
                    <span className="text-sm font-medium text-gray-700 group-hover:text-blue-700">Innovator Assessment</span>
                    <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-blue-500" />
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Bottom CTA strip */}
      <section className="py-14 bg-slate-900 text-white">
        <div className="container max-w-4xl mx-auto px-6 text-center">
          <p className="text-gray-400 text-sm font-medium uppercase tracking-widest mb-3">Innovators Serendipity Academy</p>
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Practical thinking for leaders who act.</h2>
          <p className="text-gray-400 max-w-xl mx-auto mb-8 leading-relaxed">
            Programs built around peer learning, expert input, and real work — not slides and case studies. No gurus. No graded assessments.
          </p>
          <a href="/about">
            <Button variant="outline" className="bg-transparent border-white/30 text-white hover:bg-white/10 hover:text-white rounded-xl px-8">
              About the Academy
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default InnovationAuditGuide;
