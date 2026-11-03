import { FormEvent, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CircleAlert,
  Compass,
  Leaf,
  Mail,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  resilienceDimensions,
  resiliencePillars,
  resilienceQuestions,
  resilienceResponseOptions,
  type ResilienceDimensionId,
  type ResiliencePillarId,
} from '@/data/resilienceAssessment';
import {
  recordResilienceAssessmentComplete,
  recordResilienceAssessmentStart,
  type ResilienceAssessmentResult,
} from '@/services/resilienceAssessment';

type AssessmentStep = 'intro' | 'gate' | 'assessment' | 'results';
type DeliveryState = 'idle' | 'sending' | 'sent' | 'error';

const dimensionById = Object.fromEntries(
  resilienceDimensions.map(dimension => [dimension.id, dimension]),
) as Record<ResilienceDimensionId, (typeof resilienceDimensions)[number]>;

const pillarById = Object.fromEntries(
  resiliencePillars.map(pillar => [pillar.id, pillar]),
) as Record<ResiliencePillarId, (typeof resiliencePillars)[number]>;

const getLevel = (score: number) => {
  if (score >= 90) {
    return {
      label: 'Signature Resource',
      description: 'Resilience capabilities appear highly available to you. Explore how to use them deliberately without overusing them.',
      color: '#2d6a4f',
    };
  }
  if (score >= 75) {
    return {
      label: 'Strong Resource',
      description: 'Your profile suggests strong access to resilience resources across many situations.',
      color: '#397153',
    };
  }
  if (score >= 60) {
    return {
      label: 'Available Capacity',
      description: 'You have a useful resilience foundation. Greater intentionality can make these resources more reliable under pressure.',
      color: '#356f7f',
    };
  }
  if (score >= 40) {
    return {
      label: 'Emerging Capacity',
      description: 'Several resilience resources are present, though they may become less available when pressure rises.',
      color: '#9a7530',
    };
  }
  return {
    label: 'Needs Attention',
    description: 'Current circumstances may be demanding more resources than are easily available right now. Start with one supportive change.',
    color: '#a65332',
  };
};

const calculateDimensionScores = (answers: Record<string, number>) => {
  return resilienceDimensions.reduce((scores, dimension) => {
    const dimensionQuestions = resilienceQuestions.filter(question => question.dimension === dimension.id);
    const rawScore = dimensionQuestions.reduce((sum, question) => sum + (answers[question.id] || 0), 0);
    const minimum = dimensionQuestions.length;
    const range = dimensionQuestions.length * 4;
    scores[dimension.id] = Math.round(((rawScore - minimum) / range) * 100);
    return scores;
  }, {} as Record<ResilienceDimensionId, number>);
};

const calculatePillarScores = (dimensionScores: Record<ResilienceDimensionId, number>) => {
  return resiliencePillars.reduce((scores, pillar) => {
    const pillarDimensions = resilienceDimensions.filter(dimension => dimension.pillar === pillar.id);
    const total = pillarDimensions.reduce((sum, dimension) => sum + dimensionScores[dimension.id], 0);
    scores[pillar.id] = Math.round(total / pillarDimensions.length);
    return scores;
  }, {} as Record<ResiliencePillarId, number>);
};

const buildResult = (
  name: string,
  email: string,
  answers: Record<string, number>,
): ResilienceAssessmentResult => {
  const dimensions = calculateDimensionScores(answers);
  const pillars = calculatePillarScores(dimensions);
  const score = Math.round(
    Object.values(dimensions).reduce((sum, value) => sum + value, 0) / resilienceDimensions.length,
  );
  const ranked = [...resilienceDimensions].sort((a, b) => dimensions[b.id] - dimensions[a.id]);

  return {
    name,
    email,
    score,
    level: getLevel(score).label,
    dimensions,
    pillars,
    topResources: ranked.slice(0, 3).map(dimension => dimension.name),
    leverageDimension: ranked[ranked.length - 1].name,
  };
};

const ResilienceAssessment = () => {
  const [step, setStep] = useState<AssessmentStep>('intro');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [report, setReport] = useState<ResilienceAssessmentResult | null>(null);
  const [deliveryState, setDeliveryState] = useState<DeliveryState>('idle');
  const [transitioning, setTransitioning] = useState(false);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Human Resilience Assessment | Innovators Serendipity Academy';
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return () => {
      document.title = previousTitle;
    };
  }, [step]);

  const currentQuestion = resilienceQuestions[questionIndex];
  const currentDimension = currentQuestion ? dimensionById[currentQuestion.dimension] : resilienceDimensions[0];
  const currentPillar = pillarById[currentDimension.pillar];
  const progress = ((questionIndex + 1) / resilienceQuestions.length) * 100;

  const rankedDimensions = useMemo(() => {
    if (!report) return [];
    return [...resilienceDimensions].sort((a, b) => report.dimensions[b.id] - report.dimensions[a.id]);
  }, [report]);

  const sendCompletedReport = async (completedReport: ResilienceAssessmentResult) => {
    setDeliveryState('sending');
    try {
      await recordResilienceAssessmentComplete(completedReport);
      setDeliveryState('sent');
    } catch {
      setDeliveryState('error');
    }
  };

  const handleGateSubmit = (event: FormEvent) => {
    event.preventDefault();
    setStep('assessment');
    void recordResilienceAssessmentStart(name.trim(), email.trim()).catch(() => undefined);
  };

  const handleAnswer = (value: number) => {
    if (transitioning || !currentQuestion) return;

    const updatedAnswers = { ...answers, [currentQuestion.id]: value };
    setAnswers(updatedAnswers);
    setTransitioning(true);

    window.setTimeout(() => {
      if (questionIndex < resilienceQuestions.length - 1) {
        setQuestionIndex(index => index + 1);
      } else {
        const completedReport = buildResult(name.trim(), email.trim(), updatedAnswers);
        setReport(completedReport);
        setStep('results');
        void sendCompletedReport(completedReport);
      }
      setTransitioning(false);
    }, 180);
  };

  const handlePrevious = () => {
    if (questionIndex === 0 || transitioning) return;
    setQuestionIndex(index => index - 1);
  };

  const resetAssessment = () => {
    setStep('intro');
    setQuestionIndex(0);
    setAnswers({});
    setName('');
    setEmail('');
    setReport(null);
    setDeliveryState('idle');
  };

  return (
    <div className="min-h-screen overflow-hidden bg-[#f5f3ec] text-[#102c43]">
      <header className="relative z-20 border-b border-[#173b52]/10 bg-[#f5f3ec]/90 backdrop-blur">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:px-8">
          <Link to="/" className="flex items-center gap-3 text-[#153b57]">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#b58a3b]/40 bg-white shadow-sm">
              <Compass className="h-5 w-5 text-[#9a6b25]" />
            </div>
            <div>
              <div className="text-lg font-semibold tracking-[0.18em]">ISA</div>
              <div className="hidden text-[10px] uppercase tracking-[0.17em] text-[#567083] sm:block">Human Resilience</div>
            </div>
          </Link>
          <Link to="/" className="flex items-center gap-2 text-sm font-medium text-[#456175] transition-colors hover:text-[#173b52]">
            <ArrowLeft className="h-4 w-4" />
            Back to ISA
          </Link>
        </div>
      </header>

      {step === 'intro' && (
        <main className="relative">
          <div className="absolute -left-40 top-24 h-96 w-96 rounded-full bg-[#7ca38c]/15 blur-3xl" />
          <div className="absolute right-0 top-0 h-[34rem] w-[34rem] rounded-full bg-[#d4ad63]/15 blur-3xl" />
          <div className="relative mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl items-center gap-14 px-5 py-14 md:px-8 lg:grid-cols-[1.03fr_0.97fr] lg:py-20">
            <section className="max-w-2xl">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#2f765b]/20 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#2f765b] shadow-sm">
                <Leaf className="h-4 w-4" />
                Human Resilience Assessment
              </div>
              <h1 className="text-5xl font-semibold leading-[1.02] tracking-[-0.045em] text-[#123650] sm:text-6xl lg:text-7xl">
                Discover what helps you stay
                <span className="block bg-gradient-to-r from-[#2f765b] via-[#39758a] to-[#a8782f] bg-clip-text text-transparent">
                  clear, grounded and moving.
                </span>
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-8 text-[#526979]">
                A practical snapshot of the resilience resources currently available to you across ten dimensions of thinking, purpose, action and connection.
              </p>

              <div className="mt-10 grid max-w-2xl grid-cols-3 gap-3">
                {[
                  ['40', 'focused questions'],
                  ['10', 'resilience dimensions'],
                  ['8–10', 'minutes'],
                ].map(([value, label]) => (
                  <div key={label} className="rounded-2xl border border-[#173b52]/10 bg-white/65 p-4 shadow-sm backdrop-blur">
                    <div className="text-2xl font-semibold text-[#153b57]">{value}</div>
                    <div className="mt-1 text-xs leading-4 text-[#687d8b]">{label}</div>
                  </div>
                ))}
              </div>

              <Button
                onClick={() => setStep('gate')}
                className="mt-10 h-14 rounded-full bg-[#174a5f] px-8 text-base font-semibold text-white shadow-[0_14px_35px_rgba(23,74,95,0.22)] transition-all hover:-translate-y-0.5 hover:bg-[#103b4d]"
              >
                Begin your assessment
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <p className="mt-5 flex items-center gap-2 text-sm text-[#6b7c86]">
                <ShieldCheck className="h-4 w-4 text-[#3d765b]" />
                Private, non-clinical and designed for development.
              </p>
            </section>

            <section className="relative mx-auto w-full max-w-[590px]">
              <div className="absolute inset-8 rounded-full bg-gradient-to-br from-[#82a590]/35 via-[#d7bc78]/20 to-[#4a7890]/25 blur-2xl" />
              <div className="relative overflow-hidden rounded-[2.25rem] border border-white/80 bg-white/75 p-3 shadow-[0_35px_90px_rgba(20,54,75,0.18)] backdrop-blur">
                <img
                  src="/assets/resilience-wheel-aug-2026.jpg"
                  alt="ISA Resilience Ecosystem wheel showing ten resilience dimensions"
                  className="aspect-square w-full rounded-[1.75rem] object-cover"
                />
              </div>
            </section>
          </div>
        </main>
      )}

      {step === 'gate' && (
        <main className="relative flex min-h-[calc(100vh-5rem)] items-center justify-center px-5 py-14">
          <div className="absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-[#7ca38c]/20 to-[#d4ad63]/15 blur-3xl" />
          <div className="relative w-full max-w-xl rounded-[2rem] border border-white bg-white/80 p-7 shadow-[0_30px_80px_rgba(20,54,75,0.14)] backdrop-blur md:p-10">
            <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e7f0eb] text-[#2f765b]">
              <Mail className="h-6 w-6" />
            </div>
            <div className="text-xs font-semibold uppercase tracking-[0.17em] text-[#9a6b25]">Your personal profile</div>
            <h2 className="mt-3 text-4xl font-semibold tracking-[-0.035em] text-[#123650]">Where should we send your results?</h2>
            <p className="mt-4 leading-7 text-[#607482]">
              Your results will appear immediately and a copy of your resilience profile will be sent to your inbox.
            </p>

            <form onSubmit={handleGateSubmit} className="mt-8 space-y-5">
              <div>
                <Label htmlFor="resilience-name" className="mb-2 block text-sm font-semibold text-[#29485d]">Full name</Label>
                <Input
                  id="resilience-name"
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={120}
                  value={name}
                  onChange={event => setName(event.target.value)}
                  placeholder="Your name"
                  className="h-12 rounded-xl border-[#173b52]/15 bg-white px-4 text-base focus-visible:ring-[#2f765b]"
                />
              </div>
              <div>
                <Label htmlFor="resilience-email" className="mb-2 block text-sm font-semibold text-[#29485d]">Email address</Label>
                <Input
                  id="resilience-email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={254}
                  value={email}
                  onChange={event => setEmail(event.target.value)}
                  placeholder="you@company.com"
                  className="h-12 rounded-xl border-[#173b52]/15 bg-white px-4 text-base focus-visible:ring-[#2f765b]"
                />
              </div>
              <Button type="submit" className="h-14 w-full rounded-xl bg-[#174a5f] text-base font-semibold text-white hover:bg-[#103b4d]">
                Start the 40 questions
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <p className="text-center text-xs leading-5 text-[#7a8a94]">
                By continuing, you agree that ISA may process your responses to provide this assessment. See our{' '}
                <Link to="/datenschutz" className="underline decoration-[#9a6b25]/50 underline-offset-2">privacy policy</Link>.
              </p>
            </form>
          </div>
        </main>
      )}

      {step === 'assessment' && currentQuestion && (
        <main className="relative min-h-[calc(100vh-5rem)]">
          <div className="fixed left-0 right-0 top-20 z-30 h-1 bg-[#dfe4df]">
            <div
              className="h-full transition-all duration-500"
              style={{ width: `${progress}%`, backgroundColor: currentDimension.accent }}
            />
          </div>

          <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-5xl items-center px-5 py-16 md:px-8">
            <div className={`w-full transition-all duration-150 ${transitioning ? 'translate-y-1 opacity-0' : 'translate-y-0 opacity-100'}`}>
              <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span
                    className="rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.13em] text-white"
                    style={{ backgroundColor: currentDimension.accent }}
                  >
                    {currentPillar.name}
                  </span>
                  <span className="text-sm font-medium text-[#607482]">{currentDimension.name}</span>
                </div>
                <div className="text-sm font-medium tabular-nums text-[#6f808b]">
                  {questionIndex + 1} <span className="text-[#a5b0b7]">/ {resilienceQuestions.length}</span>
                </div>
              </div>

              <section className="rounded-[2rem] border border-white bg-white/80 p-6 shadow-[0_26px_70px_rgba(20,54,75,0.11)] backdrop-blur md:p-10">
                <div className="mb-3 text-sm font-medium" style={{ color: currentDimension.accent }}>
                  {currentDimension.description}
                </div>
                <h2 className="max-w-4xl text-3xl font-semibold leading-tight tracking-[-0.025em] text-[#123650] md:text-4xl">
                  {currentQuestion.statement}
                </h2>
                <p className="mt-4 text-sm text-[#71838e]">Choose the response that best reflects your last 4–6 weeks.</p>

                <div className="mt-8 grid gap-3">
                  {resilienceResponseOptions.map(option => {
                    const isSelected = answers[currentQuestion.id] === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => handleAnswer(option.value)}
                        aria-pressed={isSelected}
                        className={`group flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-150 md:p-5 ${
                          isSelected
                            ? 'border-[#2f765b] bg-[#edf5f0] shadow-sm'
                            : 'border-[#173b52]/10 bg-[#fbfcfa] hover:-translate-y-0.5 hover:border-[#2f765b]/55 hover:bg-white hover:shadow-md'
                        }`}
                      >
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold transition-colors ${
                            isSelected ? 'bg-[#2f765b] text-white' : 'bg-[#e7edeb] text-[#456175] group-hover:bg-[#2f765b] group-hover:text-white'
                          }`}
                        >
                          {option.value}
                        </span>
                        <span className="text-base font-medium text-[#29485d] md:text-lg">{option.label}</span>
                        {isSelected && <Check className="ml-auto h-5 w-5 text-[#2f765b]" />}
                      </button>
                    );
                  })}
                </div>
              </section>

              <div className="mt-6 flex items-center justify-between">
                <button
                  type="button"
                  onClick={handlePrevious}
                  disabled={questionIndex === 0}
                  className="flex items-center gap-2 text-sm font-semibold text-[#5f7481] transition-colors hover:text-[#173b52] disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Previous
                </button>
                <span className="hidden text-xs text-[#82919a] sm:block">Your selected answer advances automatically</span>
              </div>
            </div>
          </div>
        </main>
      )}

      {step === 'results' && report && (
        <main className="relative pb-24">
          <div className="absolute left-0 top-0 h-[28rem] w-full bg-gradient-to-b from-[#dfece5] via-[#eef2eb] to-transparent" />
          <div className="relative mx-auto max-w-6xl px-5 py-16 md:px-8">
            <section className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr]">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#2f765b]/20 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#2f765b]">
                  <Sparkles className="h-4 w-4" />
                  {name.split(' ')[0]}'s resilience snapshot
                </div>
                <div className="mt-7 flex items-end gap-4">
                  <div className="text-8xl font-semibold leading-none tracking-[-0.07em] text-[#123650] md:text-9xl">{report.score}</div>
                  <div className="pb-3 text-lg text-[#6b7e89]">/ 100</div>
                </div>
                <div className="mt-5 text-3xl font-semibold" style={{ color: getLevel(report.score).color }}>
                  {report.level}
                </div>
                <p className="mt-4 max-w-lg text-lg leading-8 text-[#586f7e]">{getLevel(report.score).description}</p>

                <div aria-live="polite" className="mt-7">
                  {deliveryState === 'sending' && (
                    <div className="flex items-center gap-2 text-sm text-[#637987]"><Mail className="h-4 w-4" /> Sending your profile to {email}…</div>
                  )}
                  {deliveryState === 'sent' && (
                    <div className="flex items-center gap-2 text-sm font-medium text-[#2f765b]"><Check className="h-4 w-4" /> Your profile has been sent to {email}.</div>
                  )}
                  {deliveryState === 'error' && (
                    <div className="rounded-xl border border-[#b45c2d]/20 bg-white/70 p-4 text-sm text-[#7d442c]">
                      <div className="flex items-center gap-2 font-medium"><CircleAlert className="h-4 w-4" /> Your results are safe on this page, but the email could not be sent.</div>
                      <button onClick={() => void sendCompletedReport(report)} className="mt-2 font-semibold underline underline-offset-2">Try sending again</button>
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {resiliencePillars.map(pillar => (
                  <div key={pillar.id} className="rounded-[1.5rem] border border-white bg-white/80 p-5 shadow-[0_18px_50px_rgba(20,54,75,0.09)] backdrop-blur md:p-6">
                    <div className="text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: pillar.accent }}>{pillar.name}</div>
                    <div className="mt-2 text-4xl font-semibold text-[#173b52]">{report.pillars[pillar.id]}</div>
                    <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#e6ebe8]">
                      <div className="h-full rounded-full" style={{ width: `${report.pillars[pillar.id]}%`, backgroundColor: pillar.accent }} />
                    </div>
                    <p className="mt-3 hidden text-xs leading-5 text-[#71838e] sm:block">{pillar.question}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-20">
              <div className="mb-8">
                <div className="text-xs font-semibold uppercase tracking-[0.17em] text-[#9a6b25]">Your ten dimensions</div>
                <h2 className="mt-2 text-4xl font-semibold tracking-[-0.035em] text-[#123650]">Your resilience profile</h2>
                <p className="mt-3 max-w-2xl leading-7 text-[#607482]">The pattern matters more than any single number. Peaks show resources you can use deliberately; lower areas show where support may create leverage.</p>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {resilienceDimensions.map(dimension => {
                  const score = report.dimensions[dimension.id];
                  return (
                    <div key={dimension.id} className="rounded-2xl border border-[#173b52]/10 bg-white/70 p-5">
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <div className="font-semibold text-[#29485d]">{dimension.name}</div>
                          <div className="mt-1 text-xs text-[#7b8b95]">{dimension.description}</div>
                        </div>
                        <div className="text-2xl font-semibold tabular-nums" style={{ color: dimension.accent }}>{score}</div>
                      </div>
                      <div className="mt-4 h-2 overflow-hidden rounded-full bg-[#e4e9e6]">
                        <div className="h-full rounded-full transition-all duration-700" style={{ width: `${score}%`, backgroundColor: dimension.accent }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="mt-20 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="rounded-[2rem] bg-[#153b57] p-7 text-white shadow-[0_24px_65px_rgba(18,54,80,0.18)] md:p-9">
                <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d7b66f]">Your signature resources</div>
                <div className="mt-7 space-y-7">
                  {rankedDimensions.slice(0, 3).map((dimension, index) => (
                    <div key={dimension.id} className="flex gap-4 border-b border-white/10 pb-7 last:border-0 last:pb-0">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-sm font-semibold text-[#e4c982]">0{index + 1}</div>
                      <div>
                        <div className="flex flex-wrap items-baseline gap-3">
                          <h3 className="text-xl font-semibold">{dimension.name}</h3>
                          <span className="text-sm font-semibold text-[#92c4ad]">{report.dimensions[dimension.id]}</span>
                        </div>
                        <p className="mt-2 leading-7 text-white/70">{dimension.resourceCopy}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {rankedDimensions.length > 0 && (
                <div className="rounded-[2rem] border border-[#b88938]/20 bg-[#fbf6e9] p-7 md:p-9">
                  <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9a6b25]">Your greatest leverage</div>
                  <div className="mt-6 flex items-end justify-between gap-4">
                    <h3 className="text-3xl font-semibold tracking-[-0.025em] text-[#123650]">{rankedDimensions[rankedDimensions.length - 1].name}</h3>
                    <span className="text-3xl font-semibold text-[#a8782f]">{report.dimensions[rankedDimensions[rankedDimensions.length - 1].id]}</span>
                  </div>
                  <p className="mt-5 leading-7 text-[#607482]">{rankedDimensions[rankedDimensions.length - 1].leverageCopy}</p>
                  <div className="mt-7 rounded-2xl bg-white/80 p-5">
                    <div className="flex items-center gap-2 font-semibold text-[#2f765b]"><Leaf className="h-5 w-5" /> Your 30-day experiment</div>
                    <p className="mt-3 text-sm leading-6 text-[#667a87]">Choose one small behaviour connected to this dimension. Decide when you will practise it, what will trigger it and who can support you.</p>
                  </div>
                </div>
              )}
            </section>

            <section className="mt-16 rounded-[2rem] border border-[#173b52]/10 bg-white/70 p-7 text-center md:p-10">
              <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#123650]">Your resilience is not a fixed score.</h2>
              <p className="mx-auto mt-4 max-w-2xl leading-7 text-[#607482]">It changes with context, pressure, relationships, energy and practice. Use this snapshot to choose one meaningful next step.</p>
              <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button asChild className="h-12 rounded-full bg-[#174a5f] px-7 text-white hover:bg-[#103b4d]">
                  <Link to="/resilience-for-the-future">Explore Resilience for the Future</Link>
                </Button>
                <Button onClick={resetAssessment} variant="outline" className="h-12 rounded-full border-[#173b52]/20 bg-transparent px-7 text-[#29485d] hover:bg-white">
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Retake assessment
                </Button>
              </div>
            </section>
          </div>
        </main>
      )}
    </div>
  );
};

export default ResilienceAssessment;
