import { useCourse } from '@/components/booking/useCourses';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Brain,
  Check,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Clock3,
  Compass,
  HeartPulse,
  Route,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { track, trackCheckoutIntent } from '@/lib/track';
import ResilienceSystemWheel from '@/components/ResilienceSystemWheel';
import { resilienceDimensions } from '@/data/resilienceAssessment';
import elisabethPortrait from '../../assets/elisabeth-drzaic-lang.jpg';
import WaitlistForm from '@/components/booking/WaitlistForm';
import { cohortRange, formatSessionDate, getAvailability, bookingSchema, formatPrice, formatTimes, nextCohortText } from '@/data/courses';

const modules = [
  {
    number: '01',
    title: 'Rethink the Storm',
    lens: 'Mind',
    question: 'How do I think when certainty disappears?',
    capabilities: ['Positive attitude', 'Reframing', 'Brain agility'],
    outcome:
      'Recognise how uncertainty affects your thinking and learn techniques for moving from threat-oriented thinking to constructive possibility.',
    icon: Brain,
    accent: 'from-[#173f51] to-[#24667a]',
    experiment: 'When a challenge comes up, separate the facts from your first interpretation. Try one alternative perspective and notice what changes.',
  },
  {
    number: '02',
    title: 'Know Your Compass',
    lens: 'Purpose',
    question: 'What keeps me grounded when everything moves?',
    capabilities: ['Moral compass', 'Role models', 'Strengths'],
    outcome:
      'Clarify the values, people and strengths you can draw on when the situation is ambiguous or changing.',
    icon: Compass,
    accent: 'from-[#8a5a25] to-[#c38b41]',
    experiment: 'Choose one value you want to honour this week. Use it to guide a real decision and reflect on how that affected your sense of direction.',
  },
  {
    number: '03',
    title: "Move Before You're Ready",
    lens: 'Action',
    question: 'How do I act when the outcome is uncertain?',
    capabilities: ['Face your fears', 'Courage', 'Active coping'],
    outcome:
      'Distinguish productive discomfort from overload and learn how to translate fear into thoughtful, forward-moving action.',
    icon: Target,
    accent: 'from-[#a85227] to-[#d47b3d]',
    experiment: 'Choose one manageable step you have been postponing. Take it, then compare what actually happened with what you expected.',
  },
  {
    number: '04',
    title: "Don't Navigate Alone",
    lens: 'Connection',
    question: 'Who and what helps me sustain the journey?',
    capabilities: ['Supportive relationships', 'Physical wellbeing'],
    outcome:
      'Build a deliberate support ecosystem and identify the energy practices that make resilient performance sustainable.',
    icon: Users,
    accent: 'from-[#245b45] to-[#3d8262]',
    experiment: 'Try one small change to how you seek support or protect recovery. Notice its effect on your energy and ability to respond throughout the week.',
  },
];

const outcomes = [
  'Stay clear when certainty disappears',
  'Remain grounded as circumstances change',
  'Act thoughtfully despite uncertainty',
  'Recover constructively from pressure',
  'Use your strengths deliberately',
  'Build relationships for support and challenge',
  'Sustain energy for meaningful work',
  'Remain curious and adaptive',
  'Create new possibilities through change',
];

const audiences = [
  'Leaders and managers',
  'Founders and entrepreneurs',
  'Innovators and creative professionals',
  'Change leaders and project leaders',
  'Experienced professionals',
];

const journey = [
  { label: 'Before', title: 'Human Resilience Assessment™', icon: ClipboardCheck },
  { label: 'Week 1', title: 'Rethink the Storm', icon: Brain },
  { label: 'Week 2', title: 'Know Your Compass', icon: Compass },
  { label: 'Week 3', title: "Move Before You're Ready", icon: Target },
  { label: 'Week 4', title: "Don't Navigate Alone", icon: Users },
  { label: 'After', title: 'Post-assessment & personal plan', icon: Route },
];

const individualIncludes = [
  'Four live, interactive 60-minute sessions',
  'Human Resilience Assessment™ before and after the programme',
  'Your individual Human Resilience Profile™',
  'Human Resilience Playbook™',
  'Four practical between-session experiments',
  'Personal Human Resilience Plan™',
];

const teamEmail =
  'mailto:office@innovators-serendipity.com?subject=Resilience%20for%20the%20Future%20%E2%80%94%20Team%20Cohort';

const ResilienceCourse = () => {
  const RESILIENCE = useCourse('resilience');
  const AVAILABILITY = getAvailability(RESILIENCE);
  const checkoutUrl = RESILIENCE.checkoutUrl ?? '';
  const pending = RESILIENCE.status === 'pending';
  const hasCheckout = AVAILABILITY.mode === 'open';
  const COHORT_LABEL = AVAILABILITY.cohort?.label.en ?? '';
  const COHORT_RHYTHM = AVAILABILITY.cohort?.rhythm.en ?? '';
  const COHORT_RANGE = AVAILABILITY.cohort ? cohortRange(AVAILABILITY.cohort, 'en') : '';
  const COHORT_SESSIONS = AVAILABILITY.cohort?.sessions ?? [];
  const price = RESILIENCE.price?.amount;
  const priceLabel = price ? formatPrice(price, 'en') : '';
  const compareAt = RESILIENCE.price?.compareAt;
  const closedLabel = nextCohortText(RESILIENCE, 'en');
  const checkout = (cta: string) => { if (price) trackCheckoutIntent({ cta, item_id: 'resilience', value:price }); };
  const bookingHref = hasCheckout ? checkoutUrl : '#pricing';
  const bookingCta = hasCheckout ? `Book ${COHORT_LABEL} · ${priceLabel}` : 'Register your interest';

  const [openModule, setOpenModule] = useState(0);

  // Links like /resilience-for-the-future#book come from the course catalogue.
  useEffect(() => {
    if (window.location.hash === '#book') {
      setTimeout(() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' }), 150);
    }
  }, []);


  // Engagement signals: page view, scroll depth, and whether the pricing section was actually seen.
  useEffect(() => {
    if (pending) return;
    track('view_item', { item_id: 'resilience', item_name: 'Resilience for the Future', ...(hasCheckout ? { currency:'EUR', value: price } : {}) });
  }, [hasCheckout, price, pending]);

  useEffect(() => {

    const marks = [25, 50, 75, 90];
    const fired = new Set<number>();
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max <= 0) return;
      const pct = (window.scrollY / max) * 100;
      marks.forEach((mark) => {
        if (pct >= mark && !fired.has(mark)) {
          fired.add(mark);
          track('resilience_scroll', { percent_scrolled: mark });
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const pricing = document.getElementById('pricing');
    let observer: IntersectionObserver | undefined;
    if (pricing && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            track('view_pricing', { page: 'resilience' });
            observer?.disconnect();
          }
        },
        { threshold: 0.4 },
      );
      observer.observe(pricing);
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer?.disconnect();
    };
  }, []);

  const courseSchema = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: 'Resilience for the Future',
    description:
      'Discover and strengthen your personal Human Resilience System across ten connected dimensions through four live modules, seven-day experiments and before-and-after assessment.',
    provider: {
      '@type': 'Organization',
      name: 'Innovators Serendipity Academy',
      sameAs: 'https://www.innovators-serendipity.com',
    },
    educationalLevel: 'Professional development',
    timeRequired: 'PT4H',
    ...bookingSchema(RESILIENCE),
    teaches: outcomes,
  };

  return (
    <div className="min-h-screen overflow-hidden bg-[#f7f4ed] text-[#102f3e]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema).replace(/</g, '\\u003c') }} />
      <Navbar />

      <main>
        <section className="relative isolate overflow-hidden pb-20 pt-32 md:pb-28 md:pt-40">
          <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_15%_15%,rgba(203,151,76,0.2),transparent_34%),radial-gradient(circle_at_85%_20%,rgba(64,127,96,0.18),transparent_31%),linear-gradient(135deg,#f9f5eb_0%,#eef4ef_48%,#edf3f5_100%)]" />
          <div className="absolute -right-24 top-24 -z-10 h-80 w-80 rounded-full border border-[#2f7258]/15" />
          <div className="absolute -right-8 top-40 -z-10 h-52 w-52 rounded-full border border-[#b77932]/20" />

          <div className="container mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-[1.04fr_0.96fr]">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#2f7258]/20 bg-white/70 px-4 py-2 text-sm font-semibold tracking-wide text-[#2f7258] shadow-sm backdrop-blur">
                <Sparkles className="h-4 w-4" />
                {hasCheckout ? COHORT_LABEL : 'Four-week live programme'}
              </div>

              <p className="mb-3 text-sm font-bold uppercase tracking-[0.24em] text-[#a46c2e]">
                Resilience for the Future™
              </p>
              <h1 className="max-w-4xl text-4xl font-black leading-[1.06] text-[#102f3e] sm:text-5xl lg:text-6xl xl:text-7xl">
                Navigate change without losing what makes you human.
              </h1>
              <p className="mt-7 max-w-2xl text-xl leading-relaxed text-[#38545e]">
                Discover what supports you, what drains you and what you can deliberately change. Strengthen your
                personal resilience system through a four-week journey of reflection, live learning and real-life experiments.
              </p>

              <div className="mt-6 border-l-2 border-[#39755b] pl-4 text-[#38545e]">
                <p className="font-bold">{hasCheckout ? `Next cohort: ${COHORT_RANGE}` : closedLabel}</p>
                <p className="mt-1 text-sm">{hasCheckout ? `${COHORT_RHYTHM} · ` : ''}Four live online sessions</p>
              </div>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Button asChild size="lg" className="h-[3.25rem] rounded-full bg-[#245b45] px-7 text-white hover:bg-[#183f31]">
                  <a href="#pricing" onClick={() => track('resilience_cta_click', { cta: 'hero_primary' })}>
                    {hasCheckout ? `Book your ${COHORT_LABEL} place` : pending ? 'Dates and registration' : 'Join the waitlist'} <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-[3.25rem] rounded-full border-[#173f51]/25 bg-white/60 px-7 text-[#173f51] hover:bg-white"
                >
                  <Link to="/resilience-assessment">Start with your assessment</Link>
                </Button>
              </div>

              <div className="mt-10 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  ['4 weeks', 'Development journey'],
                  ['4 × 60 min', 'Live sessions'],
                  ['Small cohort', 'Peer learning'],
                  ['Measured', 'Pre & post profile'],
                ].map(([value, label]) => (
                  <div key={value} className="rounded-2xl border border-white/70 bg-white/60 p-4 shadow-sm backdrop-blur">
                    <p className="font-bold text-[#173f51]">{value}</p>
                    <p className="mt-1 text-xs leading-snug text-[#5b7077]">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-xl">
              <div className="absolute inset-8 rounded-full bg-[#d9c08e]/30 blur-3xl" />
              <div className="relative rounded-[2rem] border border-white/80 bg-white/70 p-3 shadow-[0_30px_80px_rgba(19,55,67,0.18)] backdrop-blur">
                <img
                  src={elisabethPortrait}
                  alt="Elisabeth Drzaic-Lang, founder of Innovators Serendipity Academy"
                  className="aspect-square w-full rounded-[1.5rem] object-cover object-top"
                  width="977"
                  height="1400"
                />
              </div>
              <div className="absolute -bottom-6 -left-4 max-w-xs rounded-2xl bg-[#102f3e] p-5 text-white shadow-xl sm:-left-10">
                <p className="text-lg font-semibold">Elisabeth Drzaic-Lang</p>
                <p className="mt-1 text-sm text-[#e5ba71]">Founder & Executive Coach</p>
                <a href="#the-thinking" className="mt-3 inline-flex items-center gap-2 text-sm underline underline-offset-4 hover:text-[#e5ba71]">
                  The thinking behind the approach <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#102f3e] py-12 text-white">
          <div className="container mx-auto max-w-6xl px-6 text-center">
            <p className="text-2xl font-semibold leading-relaxed md:text-4xl">
              Four weeks. Four live sessions. <span className="text-[#e4b76b]">Four real-life experiments.</span>
              <br className="hidden md:block" /> One personal resilience system for the road ahead.
            </p>
          </div>
        </section>

        <section className="py-20 md:py-28">
          <div className="container mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div className="lg:sticky lg:top-28">
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#a46c2e]">Why this, why now</p>
              <h2 className="mt-4 text-3xl font-black leading-tight text-[#102f3e] md:text-5xl">
                Change is no longer an event. It is the environment.
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-[#526b73]">
                AI, transformation, uncertainty and accelerating expectations ask us to learn, adapt and decide before
                all the answers are available. Expertise alone is not enough.
              </p>
              <div className="mt-8 rounded-3xl border border-[#b77a34]/20 bg-[#f0e5d2] p-6">
                <ShieldCheck className="h-8 w-8 text-[#8d5e28]" />
                <p className="mt-4 font-semibold leading-relaxed text-[#4d4334]">
                  Resilience is not about becoming tougher or enduring more. It is about preserving the capacity to
                  think, connect, act and create through change.
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-[#173f51]">What you will strengthen</h3>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {outcomes.map((outcome) => (
                  <div key={outcome} className="flex gap-3 rounded-2xl border border-[#173f51]/10 bg-white p-5 shadow-sm">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#357359]" />
                    <p className="font-medium leading-relaxed text-[#38545e]">{outcome}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="your-system" className="scroll-mt-24 border-t border-[#173f51]/10 pb-20 pt-16 md:pb-28">
          <div className="container mx-auto max-w-6xl px-6">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#39755b]">The Human Resilience System</p>
              <h2 className="mt-4 text-3xl font-black text-[#102f3e] md:text-5xl">Ten dimensions. Your own pattern.</h2>
              <p className="mt-5 text-lg leading-relaxed text-[#526b73]">
                Resilience draws on how you think, what guides you, how you act and who or what sustains you.
                These ten connected dimensions form your Human Resilience System.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-[#526b73]">
                The four live sessions are the learning journey through that system. They help you understand how its
                parts work together and choose where a deliberate change could help you most.
              </p>
            </div>
            <div className="mt-12 grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]">
              <figure>
                <ResilienceSystemWheel />
                <figcaption className="mx-auto mt-5 max-w-xs text-center text-sm leading-relaxed text-[#526b73]">
                  Your strengths, sources of support and areas to strengthen form a connected system that changes with your circumstances.
                </figcaption>
                <p className="mx-auto mt-5 max-w-sm text-center text-sm font-medium leading-relaxed text-[#38545e]">
                  The goal is not resilience for resilience's sake. It is preserving the capacity to live, lead and
                  contribute with greater clarity, purpose and fulfilment, even as circumstances change.
                </p>
              </figure>
              <ol className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
                {resilienceDimensions.map((dimension, index) => (
                  <li key={dimension.id} className="flex items-start gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#173f51]/15 bg-white text-xs font-bold text-[#173f51]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="font-bold text-[#173f51]">{dimension.name}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#526b73]">{dimension.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section id="assessment" className="scroll-mt-24 bg-[#102f3e] py-16 text-white md:py-20">
          <div className="container mx-auto grid max-w-6xl items-center gap-10 px-6 lg:grid-cols-2">
            <div>
              <ClipboardCheck className="h-9 w-9 text-[#e4b76b]" />
              <p className="mt-5 text-sm font-bold uppercase tracking-[0.22em] text-[#e4b76b]">Your starting point</p>
              <h2 className="mt-4 text-3xl font-black md:text-4xl">Begin with your own resilience profile.</h2>
              <p className="mt-5 text-lg leading-relaxed text-white/80">
                The Human Resilience Assessment™ gives you a view of your current resources across all ten dimensions.
                Use your individual profile to recognise what already helps and decide what deserves attention.
              </p>
              <Button asChild size="lg" className="mt-7 h-auto min-h-11 whitespace-normal rounded-full bg-[#e4b76b] px-7 py-3 text-[#102f3e] hover:bg-[#d5a354]">
                <Link to="/resilience-assessment">Discover your resilience profile <ArrowRight className="ml-2 h-4 w-4 shrink-0" /></Link>
              </Button>
            </div>
            <div className="space-y-5">
              {[
                ['What supports you?', 'Recognise the strengths, relationships and practices you can draw on.'],
                ['What drains you?', 'Reflect on the pressures and patterns that use up your energy or narrow your options.'],
                ['What can you change?', 'Choose a practical focus for your experiments and revisit it after the programme.'],
              ].map(([title, description]) => (
                <div key={title} className="border-l-2 border-[#e4b76b]/60 pl-5">
                  <h3 className="text-xl font-bold">{title}</h3>
                  <p className="mt-2 leading-relaxed text-white/75">{description}</p>
                </div>
              ))}
              <p className="border-t border-white/15 pt-5 text-sm leading-relaxed text-white/75">
                Complete the assessment again after the four weeks to compare your responses, reflect on what shifted
                and decide which practices to continue.
              </p>
            </div>
          </div>
        </section>

        <section id="programme" className="scroll-mt-24 bg-[#eaf0eb] py-20 md:py-28">
          <div className="container mx-auto max-w-6xl px-6">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#39755b]">The four live sessions</p>
              <h2 className="mt-4 text-3xl font-black text-[#102f3e] md:text-5xl">Four lenses to explore your system</h2>
              <p className="mt-5 text-lg leading-relaxed text-[#526b73]">
                Your assessment looks across 10 connected resilience dimensions. The four live sessions bring them
                together through four practical lenses (Mind, Purpose, Action and Connection) so you can understand
                your patterns and experiment with what works for you.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-[#526b73]">
                Each 60-minute Focus Learning Session combines a clear framework, peer learning and a practical
                seven-day experiment shaped around your own circumstances.
              </p>
            </div>
            <div className="mx-auto mt-10 grid max-w-4xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ['10 dimensions', 'what the assessment looks at'],
                ['4 lenses', 'how you explore it'],
                ['4 experiments', 'how you test it'],
                ['1 personal system', 'what you leave with'],
              ].map(([title, text]) => (
                <div key={title} className="rounded-2xl border border-[#173f51]/10 bg-white p-4 text-center shadow-sm">
                  <p className="text-lg font-black text-[#173f51]">{title}</p>
                  <p className="mt-1 text-sm leading-snug text-[#526b73]">{text}</p>
                </div>
              ))}
            </div>

            <div className="mt-12 space-y-4">
              {modules.map((module, index) => {
                const Icon = module.icon;
                const isOpen = openModule === index;
                return (
                  <article key={module.number} className="overflow-hidden rounded-3xl border border-white bg-white shadow-sm">
                    <button
                      type="button"
                      className="flex w-full items-center gap-4 p-5 text-left md:gap-6 md:p-7"
                      onClick={() => {
                        if (!isOpen) track('resilience_module_open', { module: module.number });
                        setOpenModule(isOpen ? -1 : index);
                      }}
                      aria-expanded={isOpen}
                      aria-controls={`module-${module.number}-content`}
                      id={`module-${module.number}-trigger`}
                    >
                      <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${module.accent} text-white`}>
                        <Icon className="h-7 w-7" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#9b6b34]">Module {module.number}</span>
                          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#56806d]">{module.lens}</span>
                        </div>
                        <h3 className="mt-1 text-xl font-black text-[#173f51] md:text-2xl">{module.title}</h3>
                      </div>
                      <ChevronDown className={`h-5 w-5 shrink-0 text-[#567079] transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {isOpen && (
                      <div id={`module-${module.number}-content`} role="region" aria-labelledby={`module-${module.number}-trigger`} className="border-t border-[#173f51]/10 px-5 pb-7 pt-6 md:px-7">
                        <div className="grid gap-7 md:grid-cols-[0.8fr_1.2fr]">
                          <div>
                            <p className="text-lg font-bold italic text-[#315d51]">“{module.question}”</p>
                            <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-[#9b6b34]">Capabilities</p>
                            <div className="mt-3 flex flex-wrap gap-2">
                              {module.capabilities.map((capability) => (
                                <span key={capability} className="rounded-full bg-[#f2eadc] px-3 py-1.5 text-sm font-medium text-[#72512d]">
                                  {capability}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div className="rounded-2xl bg-[#f4f7f5] p-5">
                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#39755b]">Session outcome</p>
                            <p className="mt-3 leading-relaxed text-[#49626a]">{module.outcome}</p>
                            <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-[#173f51]">
                              <Clock3 className="h-4 w-4 text-[#a46c2e]" /> 60 minutes live + one seven-day experiment
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="experiments" className="scroll-mt-24 bg-white py-16 md:py-20">
          <div className="container mx-auto max-w-6xl px-6">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#a46c2e]">Seven days. One deliberate change.</p>
              <h2 className="mt-4 text-3xl font-black text-[#102f3e] md:text-5xl">Test what works in your life.</h2>
              <p className="mt-5 text-lg leading-relaxed text-[#526b73]">
                After each session, choose a small experiment connected to your profile and a real situation.
                Try it for seven days, record what you notice in your Playbook and decide what to keep, adjust or let go.
              </p>
              <p className="mt-3 text-sm text-[#526b73]">Your experiments are personal. Here are examples of what you might try.</p>
            </div>
            <div className="mt-9 grid gap-5 sm:grid-cols-2">
              {modules.map((module) => (
                <article key={module.number} className="rounded-2xl border border-[#173f51]/10 bg-[#f7f4ed] p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8d5e28]">Experiment {module.number} · {module.lens}</p>
                  <h3 className="mt-2 text-lg font-bold text-[#173f51]">{module.title}</h3>
                  <p className="mt-3 leading-relaxed text-[#526b73]">{module.experiment}</p>
                </article>
              ))}
            </div>
            <p className="mt-7 text-lg font-semibold text-[#245b45]">
              Notice what supports you. Adjust what drains you. Keep the practices that help.
            </p>
          </div>
        </section>

        <section className="py-20 md:py-28">
          <div className="container mx-auto max-w-7xl px-6">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#a46c2e]">The participant journey</p>
              <h2 className="mt-4 text-3xl font-black text-[#102f3e] md:text-5xl">Measure. Learn. Experiment. Integrate.</h2>
            </div>

            <div className="relative mt-14 grid gap-4 md:grid-cols-3 lg:grid-cols-6">
              <div className="absolute left-[8%] right-[8%] top-9 hidden h-px bg-[#2f7258]/25 lg:block" />
              {journey.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="relative rounded-2xl border border-[#173f51]/10 bg-white p-5 text-center shadow-sm">
                    <div className="relative mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#245b45] text-white ring-8 ring-[#f7f4ed]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-[#a46c2e]">{item.label}</p>
                    <p className="mt-2 text-sm font-bold leading-snug text-[#173f51]">{item.title}</p>
                    {index > 0 && index < 5 && <p className="mt-3 text-xs text-[#65797f]">Seven-day experiment follows</p>}
                  </div>
                );
              })}
            </div>

            <p className="mt-8 text-center text-sm text-[#65797f]">
              An optional follow-up session can be added 8–12 weeks later to revisit progress and reinforce the plan.
            </p>
          </div>
        </section>

        <section className="bg-[#102f3e] py-20 text-white md:py-28">
          <div className="container mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#e4b76b]">What you leave with</p>
              <h2 className="mt-4 text-3xl font-black md:text-5xl">Your personal resilience system, put into practice.</h2>
              <p className="mt-6 text-lg leading-relaxed text-white/70">
                Leave with a clearer understanding of what supports you, evidence from your own experiments and a
                practical plan you can keep adapting as life changes.
              </p>
            </div>

            <div className="space-y-4">
              {[
                {
                  icon: ClipboardCheck,
                  title: 'Human Resilience Profile™',
                  text: 'Your personal assessment across ten connected dimensions, measured before and after the programme.',
                },
                {
                  icon: BookOpen,
                  title: 'Human Resilience Playbook™',
                  text: 'Practical tools, guided exercises and four experiments for use between sessions and beyond.',
                },
                {
                  icon: Route,
                  title: 'Human Resilience Plan™',
                  text: 'A personalised strategy that brings your insights, priorities and next steps into one usable plan.',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex gap-5 rounded-3xl border border-white/10 bg-white/[0.07] p-6">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#e4b76b] text-[#102f3e]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">{item.title}</h3>
                      <p className="mt-2 leading-relaxed text-white/65">{item.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-20 md:py-28">
          <div className="container mx-auto max-w-6xl px-6">
            <div className="grid gap-12 lg:grid-cols-2">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#39755b]">Designed for real work</p>
                <h2 className="mt-4 text-3xl font-black text-[#102f3e] md:text-5xl">Who it is for</h2>
                <p className="mt-4 text-xl font-semibold leading-snug text-[#39755b]">
                  For people leading, creating and making decisions through change.
                </p>
                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {audiences.map((audience) => (
                    <div key={audience} className="flex gap-3 rounded-2xl bg-white p-4 shadow-sm">
                      <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#39755b]" />
                      <span className="font-medium leading-snug text-[#425d66]">{audience}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[2rem] bg-[#e8dfce] p-7 md:p-10">
                <HeartPulse className="h-10 w-10 text-[#9d672b]" />
                <h3 className="mt-6 text-2xl font-black text-[#173f51]">Built for application</h3>
                <div className="mt-6 space-y-4 text-[#50626a]">
                  <p className="flex gap-3"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#39755b]" /> Your real challenges become the learning material</p>
                  <p className="flex gap-3"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#39755b]" /> Focused live learning, not long lectures</p>
                  <p className="flex gap-3"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#39755b]" /> Peer perspectives and shared learning</p>
                  <p className="flex gap-3"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#39755b]" /> Practical tools with immediate application</p>
                </div>
                <p className="mt-8 border-t border-[#173f51]/10 pt-6 text-sm leading-relaxed text-[#657077]">
                  Resilience is not a substitute for healthy systems, humane leadership or manageable workloads. The
                  programme strengthens personal capacity while keeping the wider environment in view.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="the-thinking" className="scroll-mt-24 border-t border-[#173f51]/10 py-16 md:py-20">
          <div className="container mx-auto grid max-w-6xl gap-8 px-6 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#a46c2e]">The thinking behind the approach</p>
              <h2 className="mt-4 text-3xl font-black text-[#102f3e]">Elisabeth Drzaic-Lang</h2>
              <p className="mt-3 font-semibold text-[#39755b]">Founder of Innovators Serendipity Academy<br />Executive Coach</p>
              <Link to="/about" className="mt-5 inline-flex items-center gap-2 font-semibold text-[#173f51] underline underline-offset-4 hover:text-[#39755b]">
                Meet Elisabeth and the Academy <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="space-y-5 text-lg leading-relaxed text-[#526b73]">
              <p>
                Elisabeth brings experience in global marketing leadership and executive coaching. Her work focuses
                on helping people lead with purpose and turn their potential into meaningful action.
              </p>
              <p>
                The Human Resilience System brings thinking, values, strengths, action, relationships and physical
                wellbeing into one connected view. Its starting point is the person: what helps you stay grounded,
                what places demands on you and what you can influence in your own circumstances.
              </p>
              <p>
                Developed from years of working with leaders navigating transformation, uncertainty, innovation and
                change, the Human Resilience System combines reflection with real-life experimentation. It is
                designed not to tell people how to be resilient, but to help them understand what supports their own
                capacity to think, act, connect and move forward.
              </p>
              <p>
                Your profile helps you choose a
                focus; your experiments help you discover what works; your personal plan helps you continue beyond
                the four weeks.
              </p>
            </div>
          </div>
        </section>

        <section id="pricing" className="scroll-mt-24 bg-[#eaf0eb] py-20 md:py-28">
          <span id="book" className="block scroll-mt-24" aria-hidden="true" />
          <div className="container mx-auto max-w-6xl px-6">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#39755b]">Choose your format</p>
              <h2 className="mt-4 text-3xl font-black text-[#102f3e] md:text-5xl">A measured development journey</h2>
              <p className="mt-5 text-lg leading-relaxed text-[#526b73]">
                You are not buying four isolated hours. You are building and testing a personal resilience system over four weeks.
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <article className="relative overflow-hidden rounded-[2rem] border-2 border-[#2f7258] bg-white p-7 shadow-xl md:p-9">
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#39755b]">Individual programme</p>
                {hasCheckout && (
                  <>
                    <div className="mt-5 flex items-end gap-3">
                      <span className="text-5xl font-black text-[#102f3e]">{priceLabel}</span>
                      <span className="pb-1 text-[#65797f]">per participant</span>
                    </div>
                    {compareAt && (
                      <p className="mt-2 text-sm text-[#65797f]">
                        Regular price <span className="font-semibold text-[#425d66]">{formatPrice(compareAt, 'en')}</span>
                      </p>
                    )}
                  </>
                )}
                <div className="mt-7 rounded-2xl bg-[#eef4f0] p-4">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#39755b]">
                    {hasCheckout ? `Next cohort · ${COHORT_RANGE}` : 'Next cohort'}
                  </p>
                  <p className="mt-2 text-sm font-semibold text-[#173f51]">
                    {hasCheckout ? `Four weekly live sessions · ${COHORT_RHYTHM}` : pending ? 'Four weekly live sessions' : `${closedLabel}. Join the waitlist to hear first.`}
                  </p>
                  {hasCheckout && COHORT_SESSIONS.length > 0 && (
                    <ol className="mt-3 divide-y divide-[#2f7258]/10 rounded-xl bg-white text-sm">
                      {COHORT_SESSIONS.map((session, index) => (
                        <li key={session.date} className="flex items-center gap-3 px-3 py-2.5">
                          <time
                            dateTime={session.date}
                            className="w-24 shrink-0 font-bold tabular-nums text-[#102f3e]"
                          >
                            {formatSessionDate(session.date, 'en', 'short')}
                          </time>
                          <span className="min-w-0 flex-1 text-[#425d66]">
                            <span className="text-[#65797f]">Week {index + 1} · </span>
                            {session.title.en}
                            <small className="block">{formatTimes(session.times,'en',session.date)}</small>
                          </span>
                        </li>
                      ))}
                    </ol>
                  )}
                  {AVAILABILITY.weeksToStart ? (
                    <p className="mt-1 text-sm text-[#425d66]">
                      Starts in {AVAILABILITY.weeksToStart} {AVAILABILITY.weeksToStart === 1 ? 'week' : 'weeks'}
                    </p>
                  ) : null}
                </div>
                <div className="mt-7 space-y-3">
                  {individualIncludes.map((item) => (
                    <div key={item} className="flex gap-3 text-[#425d66]">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#39755b]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
                {hasCheckout ? (
                  <Button asChild size="lg" className="mt-8 w-full rounded-full bg-[#245b45] text-white hover:bg-[#183f31]">
                    <a href={bookingHref} onClick={() => checkout('pricing_card')}>{bookingCta}</a>
                  </Button>
                ) : (
                  <div className="mt-8">
                    {pending ? <a href="mailto:office@innovators-serendipity.com">office@innovators-serendipity.com</a> : <WaitlistForm courseId="resilience" lang="en" accent="#245b45" />}
                  </div>
                )}
                {hasCheckout && (
                  <p className="mt-3 text-center text-xs font-semibold text-[#39755b]">
                    Secure booking via ThriveCart · instant confirmation by email
                  </p>
                )}
                <p className="mt-4 text-xs leading-relaxed text-[#77878c]">
                  Participants will be invited to provide detailed feedback. Testimonials and anonymised data
                  use will always require separate, explicit permission.
                </p>
              </article>

              <article className="rounded-[2rem] bg-[#102f3e] p-7 text-white shadow-xl md:p-9">
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#e4b76b]">Private team cohort</p>
                <div className="mt-5 flex items-end gap-3">
                  <span className="text-5xl font-black">
                    {RESILIENCE.teamPrice ? formatPrice(RESILIENCE.teamPrice, 'en') : 'On request'}
                  </span>
                  <span className="pb-1 text-white/60">up to 10 people</span>
                </div>
                <p className="mt-2 text-sm text-white/60">A commercially clean cohort fee for intact teams</p>
                <div className="mt-7 space-y-3">
                  {[
                    'Everything in the individual programme',
                    'A dedicated private cohort',
                    'Shared learning around real team challenges',
                    'Cohort-level, anonymised patterns and insights',
                    'Optional 8–12 week follow-up',
                  ].map((item) => (
                    <div key={item} className="flex gap-3 text-white/80">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#e4b76b]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
                <Button asChild size="lg" className="mt-8 w-full rounded-full bg-[#e4b76b] text-[#102f3e] hover:bg-[#d5a354]">
                  <a href={teamEmail} onClick={() => track('resilience_team_enquiry', { cta: 'team_card' })}>Discuss a team cohort</a>
                </Button>
                <p className="mt-4 text-xs leading-relaxed text-white/50">
                  Customisation, deeper team insights and leadership editions are scoped separately
                  {RESILIENCE.customPrice ? ', typically from ' + formatPrice(RESILIENCE.customPrice, 'en') : ''}.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden py-20 md:py-28">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(204,161,91,0.22),transparent_42%)]" />
          <div className="container mx-auto max-w-4xl px-6 text-center">
            <Compass className="mx-auto h-12 w-12 text-[#a46c2e]" />
            <h2 className="mt-6 text-3xl font-black leading-tight text-[#102f3e] md:text-5xl">
              Understand your system. Test what works.
            </h2>
            <p className="mx-auto mt-6 max-w-3xl text-xl leading-relaxed text-[#526b73]">
              Understand what keeps you clear, grounded and able to move forward, and build a way of working with
              change that is genuinely your own.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" className="rounded-full bg-[#245b45] px-7 text-white hover:bg-[#183f31]">
                <a href={bookingHref} onClick={() => (hasCheckout ? checkout('final_cta') : track('resilience_interest_click', { cta: 'final_cta' }))}>{hasCheckout ? `Join the ${COHORT_LABEL} cohort` : pending ? 'Dates and registration' : 'Join the waitlist'} <ArrowRight className="ml-2 h-4 w-4" /></a>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full border-[#173f51]/20 bg-white px-7 text-[#173f51]">
                <Link to="/resilience-assessment">Start with the assessment</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      {hasCheckout && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#173f51]/10 bg-white/95 px-4 py-3 shadow-[0_-8px_24px_rgba(16,47,62,0.08)] backdrop-blur md:hidden">
          <Button asChild size="lg" className="w-full rounded-full bg-[#245b45] text-white hover:bg-[#183f31]">
            <a href={checkoutUrl} onClick={() => checkout('mobile_bar')}>Reserve your place · {priceLabel}</a>
          </Button>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default ResilienceCourse;
