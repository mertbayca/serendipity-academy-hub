import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { recordAssessmentStart, recordAssessmentComplete } from '@/services/brevo';
import type { AssessmentResult } from '@/services/brevo';

type QuestionType = 'choice';

interface Question {
  id: string;
  text: string;
  subtext?: string;
  type: QuestionType;
  options?: { value: number; label: string }[];
  category: string;
}

const questions: Question[] = [
  // ── Adaptive Leadership ──────────────────────────────────────────────────
  {
    id: 'q1',
    text: 'A decision you championed six months ago turns out to be wrong. Your team is watching.',
    type: 'choice',
    options: [
      { value: 4, label: 'Own it publicly, explain the reasoning that failed, redirect the team' },
      { value: 2, label: 'Gather the team, present the new data, let them weigh in on next steps' },
      { value: 3, label: 'Acknowledge it one-on-one with key people, then course-correct quietly' },
      { value: 1, label: 'Reframe the outcome. The goal shifted, this was a learning sprint' },
    ],
    category: 'Adaptive Leadership',
  },
  {
    id: 'q2',
    text: 'Three weeks into a critical initiative, new data suggests your core assumption is wrong. €50k invested. What do you do?',
    type: 'choice',
    options: [
      { value: 2, label: 'Pause and commission more research before making a call' },
      { value: 4, label: 'Run a two-week kill test on the new assumption before fully pivoting' },
      { value: 1, label: 'Push forward. The team needs consistency, not pivots' },
      { value: 3, label: 'Call it. Sunk cost is a trap and the data is clear enough' },
    ],
    category: 'Adaptive Leadership',
  },
  {
    id: 'q3',
    text: 'A high-performer tells you your leadership style is slowing them down. Your first move:',
    type: 'choice',
    options: [
      { value: 3, label: 'Ask for a specific example and sit with it before responding' },
      { value: 1, label: 'Appreciate the honesty but explain why the constraints exist' },
      { value: 4, label: 'Ask what "slowing down" looks like in practice, and agree to a check-in after you change something' },
      { value: 2, label: 'Reflect on it privately and adjust what seems fair' },
    ],
    category: 'Adaptive Leadership',
  },
  {
    id: 'q4',
    text: 'Your organisation is underperforming. You have full authority. Which lever do you pull first?',
    type: 'choice',
    options: [
      { value: 1, label: 'Set clearer goals and hold people more accountable to them' },
      { value: 3, label: 'Remove blockers. Find what\'s slowing the team and eliminate it' },
      { value: 4, label: 'Diagnose before acting. Interview the team, find the real constraint' },
      { value: 2, label: 'Restructure around the strongest performers and give them more room' },
    ],
    category: 'Adaptive Leadership',
  },

  // ── Network Intelligence ──────────────────────────────────────────────────
  {
    id: 'q5',
    text: 'You need to reach a senior decision-maker at a company where you have no direct contact. What happens?',
    type: 'choice',
    options: [
      { value: 2, label: 'I ask around my network and see if anyone has a connection' },
      { value: 4, label: 'I have a warm path within 48 hours. My network is built for exactly this' },
      { value: 1, label: 'I send a well-crafted cold message and follow up twice' },
      { value: 3, label: 'I map a two- or three-step chain through existing relationships' },
    ],
    category: 'Network Intelligence',
  },
  {
    id: 'q6',
    text: 'Someone in your network reaches out asking for a favour you\'re not sure you can deliver. You:',
    type: 'choice',
    options: [
      { value: 4, label: 'Say yes if I can, and if not, connect them to who can. Giving is the default' },
      { value: 3, label: 'Assess whether I have genuine capacity, then give a straight answer' },
      { value: 1, label: 'Mentally check what I\'ve already given this person before deciding' },
      { value: 2, label: 'Help if it\'s low effort. I don\'t want to over-commit' },
    ],
    category: 'Network Intelligence',
  },
  {
    id: 'q7',
    text: 'How would you honestly describe the five people you talk to most about work?',
    type: 'choice',
    options: [
      { value: 1, label: 'Trusted. We\'ve worked in similar worlds and understand each other well' },
      { value: 4, label: 'Deliberately chosen for how differently they think from me' },
      { value: 3, label: 'A mix of industry peers and people from entirely different fields' },
      { value: 2, label: 'Whoever I\'ve ended up around. It hasn\'t been that intentional' },
    ],
    category: 'Network Intelligence',
  },
  {
    id: 'q8',
    text: 'The last time you made a major decision, who did you consult?',
    type: 'choice',
    options: [
      { value: 3, label: 'A small group of people I trust to be honest with me' },
      { value: 2, label: 'Mostly people directly affected by the decision' },
      { value: 1, label: 'Mostly myself. I\'d gathered enough information' },
      { value: 4, label: 'At least one person who I knew would actively push back on my thinking' },
    ],
    category: 'Network Intelligence',
  },

  // ── Innovation Execution ──────────────────────────────────────────────────
  {
    id: 'q9',
    text: 'You have a promising idea with real potential. What actually happens next?',
    type: 'choice',
    options: [
      { value: 3, label: 'I build a lightweight test within a week to check the core assumption' },
      { value: 1, label: 'I develop it into a proper proposal before sharing it' },
      { value: 4, label: 'I identify the riskiest assumption and design the cheapest way to kill it' },
      { value: 2, label: 'I share it with one or two trusted people to pressure-test it first' },
    ],
    category: 'Innovation Execution',
  },
  {
    id: 'q10',
    text: 'A well-reasoned initiative fails. What happens in your world?',
    type: 'choice',
    options: [
      { value: 4, label: 'The learnings go directly into future decisions. Failure data is an asset' },
      { value: 2, label: 'We hold a retrospective and write up the lessons' },
      { value: 1, label: 'We move on. Dwelling on failures isn\'t productive' },
      { value: 3, label: 'We debrief informally, adjust, and get back to building' },
    ],
    category: 'Innovation Execution',
  },
  {
    id: 'q11',
    text: 'What does your team actually measure week to week?',
    type: 'choice',
    options: [
      { value: 2, label: 'Outputs: deliverables, milestones, tasks completed' },
      { value: 4, label: 'Leading indicators: signals that predict outcomes before they arrive' },
      { value: 3, label: 'Outcomes: tied to real business results' },
      { value: 1, label: 'Activity: what we can track easily and report up' },
    ],
    category: 'Innovation Execution',
  },
  {
    id: 'q12',
    text: 'When resourcing a new initiative, how do you typically approach it?',
    type: 'choice',
    options: [
      { value: 1, label: 'Build the full plan, then request what\'s needed to execute it' },
      { value: 4, label: 'Constrain resources deliberately. Scarcity forces creative problem-solving' },
      { value: 2, label: 'Start with what I have, ask for more once I can prove traction' },
      { value: 3, label: 'Benchmark what similar efforts have needed, and plan accordingly' },
    ],
    category: 'Innovation Execution',
  },

  // ── Strategic Thinking ────────────────────────────────────────────────────
  {
    id: 'q13',
    text: 'You spot a significant problem in your market before most others do. What do you do with that?',
    type: 'choice',
    options: [
      { value: 4, label: 'Map the systemic forces behind it and look for the platform play, not just the product fix' },
      { value: 2, label: 'Solve it for our context, then see if it generalises' },
      { value: 3, label: 'Research how others are handling it, and build on what\'s working' },
      { value: 1, label: 'Move fast. First-mover advantage matters more than the perfect strategy' },
    ],
    category: 'Strategic Thinking',
  },
  {
    id: 'q14',
    text: 'Under serious pressure, what happens to your planning horizon?',
    type: 'choice',
    options: [
      { value: 2, label: 'It shrinks. I focus on the month ahead and revisit strategy when things stabilise' },
      { value: 4, label: 'It stays long. I have structural practices that protect strategic time from urgency' },
      { value: 1, label: 'It collapses to this week. Survival mode is honest mode' },
      { value: 3, label: 'I try to protect quarterly thinking but it\'s a real fight' },
    ],
    category: 'Strategic Thinking',
  },
  {
    id: 'q15',
    text: 'You\'re about to make a significant strategic bet. You have roughly 65% of the information you\'d want. You:',
    type: 'choice',
    options: [
      { value: 3, label: 'Move. I know the difference between a reversible and irreversible decision' },
      { value: 1, label: 'Wait. 65% is not enough to stake something significant on' },
      { value: 4, label: 'Move fast on what\'s reversible, slow down only on what isn\'t' },
      { value: 2, label: 'Define what the missing 35% would change, and only chase that information' },
    ],
    category: 'Strategic Thinking',
  },
  {
    id: 'q16',
    text: 'What does your personal strategy process actually look like?',
    type: 'choice',
    options: [
      { value: 2, label: 'Annual planning cycle. I revisit it when the calendar forces me to' },
      { value: 4, label: 'Ongoing. I have a regular practice of reviewing assumptions and adjusting' },
      { value: 1, label: 'Mostly intuition, refined by experience' },
      { value: 3, label: 'Quarterly. I block time for it and try to be disciplined' },
    ],
    category: 'Strategic Thinking',
  },

  // ── Learning Architecture ─────────────────────────────────────────────────
  {
    id: 'q17',
    text: 'You go through a significant professional experience, a win or a failure. How does it become lasting knowledge?',
    type: 'choice',
    options: [
      { value: 1, label: 'It becomes part of my gut instinct over time' },
      { value: 4, label: 'I extract the principle, write it down, and connect it to decisions going forward' },
      { value: 3, label: 'I debrief with someone and the conversation helps me process it' },
      { value: 2, label: 'I reflect on it informally, usually on a walk or in the morning' },
    ],
    category: 'Learning Architecture',
  },
  {
    id: 'q18',
    text: 'A strongly-held belief of yours turns out to be wrong. How often does this happen, and what follows?',
    type: 'choice',
    options: [
      { value: 4, label: 'Regularly. I actively hunt for evidence against my own positions' },
      { value: 2, label: 'Occasionally. Reality corrects me more than I correct myself' },
      { value: 3, label: 'Sometimes. I revisit assumptions when I hit friction' },
      { value: 1, label: 'Rarely. I tend to check my thinking thoroughly before committing to a view' },
    ],
    category: 'Learning Architecture',
  },
  {
    id: 'q19',
    text: 'You read something that genuinely shifts how you think about a problem. What happens to that insight?',
    type: 'choice',
    options: [
      { value: 3, label: 'I note it somewhere and come back to it when relevant' },
      { value: 1, label: 'It stays with me. I\'ll recall it when I need it' },
      { value: 4, label: 'I apply it to something active, share it with someone, and redesign how I think about that domain' },
      { value: 2, label: 'I share it with the team. Good thinking should spread' },
    ],
    category: 'Learning Architecture',
  },
  {
    id: 'q20',
    text: 'How do you protect time to think, not execute, not respond, just think?',
    type: 'choice',
    options: [
      { value: 4, label: 'It\'s blocked, labelled, and defended. Non-negotiable' },
      { value: 2, label: 'I find it in the margins: early mornings, commutes, weekends' },
      { value: 3, label: 'I try to protect it but the calendar usually wins' },
      { value: 1, label: 'I don\'t protect it explicitly. Good thinking happens in the flow of work' },
    ],
    category: 'Learning Architecture',
  },
];

const dimensionInsights: Record<string, { low: string; mid: string; high: string }> = {
  'Adaptive Leadership': {
    low: 'Your instinct is to protect your position under pressure. The shift happens when you see public accountability not as vulnerability but as the fastest way to build trust and psychological safety in your team.',
    mid: 'You have the right instincts. You listen and reflect. The gap is speed and visibility: top adaptive leaders make their reasoning transparent so others can learn from the pivot, not just the outcome.',
    high: 'You model what adaptive leadership looks like in practice. You own mistakes publicly, update fast, and turn uncertainty into teachable moments. This is rare and compounding.',
  },
  'Network Intelligence': {
    low: 'Your network is likely a mirror of people who confirm what you already think. The most asymmetric opportunities in the next decade will come from unlikely cross-domain connections. Start one intentional outside-industry conversation per week.',
    mid: 'You understand network value but haven\'t yet systematised it. The shift from good to great is moving from reactive networking to proactively engineering serendipity, creating conditions where unexpected connections happen regularly.',
    high: 'You operate with network intelligence. You think in ecosystems, give before you take, and invest in relationships before you need them. This compounds exponentially over time.',
  },
  'Innovation Execution': {
    low: 'Ideas in your world tend to stay as ideas, or get over-planned before testing. The highest-leverage shift: define the one riskiest assumption in any new idea and design the cheapest possible test to invalidate it. Speed of learning beats speed of building.',
    mid: 'You experiment, but inconsistently. The goal is to make experimentation a default reflex, not a tool you reach for in innovation sprints. Every quarter you don\'t experiment systematically is a quarter your learning compounds at zero.',
    high: 'Experimentation is in your operating system. You distinguish learning from winning, you build feedback loops into everything, and you treat failure data as an asset. This is what separates builders from operators.',
  },
  'Strategic Thinking': {
    low: 'Urgency is consuming your strategy time. This is a systems problem, not a discipline problem. Without structural protection for long-term thinking, short-term pressure always wins. One meeting per week dedicated only to thinking three moves ahead is a starting point.',
    mid: 'You can think strategically, but it\'s effortful under pressure. The goal is to make systems thinking automatic. Second-order effects, platform opportunities, and strategic optionality should be questions you ask reflexively, not deliberately.',
    high: 'You think in systems and lead with strategy even under pressure. You know which decisions are reversible, you protect your thinking time, and you see moves others miss. This is compounding intellectual advantage.',
  },
  'Learning Architecture': {
    low: 'You accumulate experience, but converting it into durable knowledge requires deliberate architecture. Without structured reflection and retrieval, most lessons dissolve. A 15-minute weekly review changes this.',
    mid: 'You reflect, but the system isn\'t consistent enough to compound. The highest performers aren\'t necessarily smarter. They just have better systems for extracting and reusing what they already know.',
    high: 'You have a learning architecture, not just a learning habit. You synthesise, teach, and apply knowledge actively. Over a decade, this creates a compounding knowledge advantage that is nearly impossible to replicate.',
  },
};

const InnovatorAssessment = () => {
  const [currentStep, setCurrentStep] = useState<'intro' | 'gate' | 'assessment' | 'results'>('intro');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [fadeIn, setFadeIn] = useState(true);
  const [leadName, setLeadName] = useState('');
  const [leadEmail, setLeadEmail] = useState('');

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  const getLevel = (score: number) => {
    if (score >= 82) return { label: 'Trailblazer', desc: 'Operating at the frontier — ready for elite peer learning', color: 'text-emerald-400' };
    if (score >= 65) return { label: 'Catalyst', desc: 'Strong foundation with high-leverage growth gaps', color: 'text-blue-400' };
    if (score >= 45) return { label: 'Builder', desc: 'Core instincts are right — systems and habits need sharpening', color: 'text-violet-400' };
    return { label: 'Explorer', desc: 'High potential, early in building the operating system for innovation', color: 'text-amber-400' };
  };

  const calculateScore = (ans: Record<string, number>) => {
    const total = Object.values(ans).reduce((sum, val) => sum + val, 0);
    return Math.round((total / (questions.length * 4)) * 100);
  };

  const getDimensionScore = (category: string, ans: Record<string, number> = answers) => {
    const dimQuestions = questions.filter(q => q.category === category);
    const total = dimQuestions.reduce((sum, q) => sum + (ans[q.id] || 0), 0);
    return Math.round((total / (dimQuestions.length * 4)) * 100);
  };

  const getDimensionInsight = (category: string) => {
    const score = getDimensionScore(category);
    const insights = dimensionInsights[category];
    if (score >= 75) return insights.high;
    if (score >= 45) return insights.mid;
    return insights.low;
  };

  const totalScore = calculateScore(answers);
  const level = getLevel(totalScore);

  const dimensions = [
    { name: 'Adaptive Leadership', short: 'Leadership' },
    { name: 'Network Intelligence', short: 'Network' },
    { name: 'Innovation Execution', short: 'Execution' },
    { name: 'Strategic Thinking', short: 'Strategy' },
    { name: 'Learning Architecture', short: 'Learning' },
  ];

  const weakestDimension = dimensions.reduce((weakest, dim) => {
    return getDimensionScore(dim.name) < getDimensionScore(weakest.name) ? dim : weakest;
  }, dimensions[0]);

  // Called when the user submits name/email — before questions start
  const handleGateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentStep('assessment');
    setFadeIn(true);

    // Data capture runs independently and never blocks the assessment journey.
    void recordAssessmentStart(leadName, leadEmail).catch(() => undefined);
  };

  const buildAssessmentResult = (finalAnswers: Record<string, number>): AssessmentResult => {
    const score = calculateScore(finalAnswers);
    const lev = getLevel(score);
    const dimScores = {
      adaptiveLeadership: getDimensionScore('Adaptive Leadership', finalAnswers),
      networkIntelligence: getDimensionScore('Network Intelligence', finalAnswers),
      innovationExecution: getDimensionScore('Innovation Execution', finalAnswers),
      strategicThinking: getDimensionScore('Strategic Thinking', finalAnswers),
      learningArchitecture: getDimensionScore('Learning Architecture', finalAnswers),
    };
    const weakest = dimensions.reduce((w, d) => {
      return getDimensionScore(d.name, finalAnswers) < getDimensionScore(w.name, finalAnswers) ? d : w;
    }, dimensions[0]);

    return {
      name: leadName,
      email: leadEmail,
      score,
      level: lev.label,
      dimensions: dimScores,
      weakestDimension: weakest.name,
    };
  };

  // Show results immediately, then save the completed report in the background.
  const handleAssessmentComplete = (finalAnswers: Record<string, number>) => {
    setCurrentStep('results');

    // Completion upserts the full contact, so it also recovers a missed start event.
    void recordAssessmentComplete(buildAssessmentResult(finalAnswers)).catch(() => undefined);
  };

  const handleAnswer = (value: number) => {
    const updated = { ...answers, [currentQuestion.id]: value };
    setAnswers(updated);

    setFadeIn(false);
    setTimeout(() => {
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
        setFadeIn(true);
      } else {
        handleAssessmentComplete(updated);
        setFadeIn(true);
      }
    }, 150);
  };

  return (
    <div className="min-h-screen bg-black text-white">

      {/* INTRO */}
      {currentStep === 'intro' && (
        <div className="min-h-screen flex items-center justify-center p-6">
          <div className="max-w-2xl text-center space-y-10">
            <div className="space-y-5">
              <div className="text-xs font-mono text-gray-500 uppercase tracking-widest">
                Innovator Readiness Assessment
              </div>
              <h1 className="text-6xl md:text-7xl font-bold tracking-tight leading-none">
                How sharp<br />is your edge?
              </h1>
              <p className="text-xl text-gray-400 max-w-lg mx-auto">
                20 scenario-based questions across 5 dimensions of innovation leadership. Honest answers only — this only works if you're ruthlessly truthful with yourself.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 text-left text-sm text-gray-500 border border-gray-800 p-6">
              {['Adaptive Leadership', 'Network Intelligence', 'Innovation Execution', 'Strategic Thinking', 'Learning Architecture'].map(d => (
                <div key={d} className="font-mono">{d}</div>
              ))}
            </div>

            <Button
              onClick={() => { setCurrentStep('gate'); setFadeIn(true); }}
              className="bg-white text-black hover:bg-gray-100 px-10 py-6 text-lg rounded-none font-semibold"
            >
              Begin Assessment
            </Button>

            <p className="text-xs text-gray-600 font-mono">5–7 minutes · No right answers · Completely confidential</p>
          </div>
        </div>
      )}

      {/* ASSESSMENT */}
      {currentStep === 'assessment' && currentQuestion && (
        <div className="min-h-screen flex flex-col">
          <div className="fixed top-0 left-0 right-0 h-0.5 bg-gray-900 z-50">
            <div className="h-full bg-white transition-all duration-300" style={{ width: `${progress}%` }} />
          </div>

          <div className="flex-1 flex items-center justify-center p-6 pt-16">
            <div className={`max-w-3xl w-full space-y-10 transition-opacity duration-150 ${fadeIn ? 'opacity-100' : 'opacity-0'}`}>
              <div className="flex items-center justify-between text-xs font-mono text-gray-600">
                <span>{currentQuestion.category}</span>
                <span>{currentQuestionIndex + 1} / {questions.length}</span>
              </div>

              <h2 className="text-3xl md:text-4xl font-bold leading-tight">
                {currentQuestion.text}
              </h2>

              <div className="space-y-3">
                {currentQuestion.options?.map((option, idx) => (
                  <button
                    key={option.value}
                    onClick={() => handleAnswer(option.value)}
                    className="w-full p-5 border border-gray-800 hover:border-white hover:bg-white hover:text-black transition-all duration-150 text-left group flex items-start gap-4"
                  >
                    <span className="text-gray-600 group-hover:text-black font-mono text-sm mt-0.5 shrink-0">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="text-lg">{option.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* EMAIL GATE */}
      {currentStep === 'gate' && (
        <div className="min-h-screen flex items-center justify-center p-6">
          <div className="max-w-lg w-full space-y-8 text-center">
            <div className="space-y-4">
              <div className="text-xs font-mono text-gray-500 uppercase tracking-widest">
                Innovator Readiness Assessment
              </div>
              <h2 className="text-5xl font-bold">Where should we send your report?</h2>
              <p className="text-gray-400 text-lg">
                Enter your details and we'll send your personalised Innovator Readiness Report — with dimension breakdown and insights — to your inbox.
              </p>
            </div>

            <form onSubmit={handleGateSubmit} className="space-y-4 text-left">
              <div>
                <Label htmlFor="gate-name" className="text-sm font-mono text-gray-400 mb-2 block">
                  Full Name
                </Label>
                <Input
                  id="gate-name"
                  type="text"
                  required
                  value={leadName}
                  onChange={e => setLeadName(e.target.value)}
                  placeholder="Your name"
                  className="bg-gray-900 border-gray-700 text-white placeholder:text-gray-600 rounded-none h-12"
                />
              </div>
              <div>
                <Label htmlFor="gate-email" className="text-sm font-mono text-gray-400 mb-2 block">
                  Email Address
                </Label>
                <Input
                  id="gate-email"
                  type="email"
                  required
                  value={leadEmail}
                  onChange={e => setLeadEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="bg-gray-900 border-gray-700 text-white placeholder:text-gray-600 rounded-none h-12"
                />
              </div>
              <Button
                type="submit"
                className="w-full bg-white text-black hover:bg-gray-100 py-6 text-lg rounded-none font-semibold"
              >
                Start Assessment
              </Button>

              <p className="text-xs text-gray-600 font-mono text-center">
                No spam. We send insights worth reading — and you can unsubscribe any time.
              </p>
            </form>
          </div>
        </div>
      )}

      {/* RESULTS */}
      {currentStep === 'results' && (
        <div className={`min-h-screen p-6 py-20 transition-opacity duration-300 ${fadeIn ? 'opacity-100' : 'opacity-0'}`}>
          <div className="max-w-4xl mx-auto space-y-20">

            {/* Score hero */}
            <div className="text-center space-y-4">
              <div className="text-xs font-mono text-gray-500 uppercase tracking-widest">
                {leadName ? `${leadName}'s` : 'Your'} Innovator Readiness Report
              </div>
              <div className="text-[9rem] md:text-[12rem] font-bold leading-none tracking-tighter">
                {totalScore}
              </div>
              <div className="text-gray-500 text-xs font-mono uppercase tracking-widest">
                Innovation Readiness Score
              </div>
              <div className="space-y-1">
                <div className={`text-4xl font-bold ${level.color}`}>{level.label}</div>
                <div className="text-gray-400 text-lg">{level.desc}</div>
              </div>
            </div>

            {/* Dimension breakdown */}
            <div className="space-y-6">
              <div className="text-xs font-mono text-gray-500 uppercase tracking-widest border-b border-gray-900 pb-4">
                Dimension Breakdown
              </div>
              {dimensions.map(dim => {
                const score = getDimensionScore(dim.name);
                return (
                  <div key={dim.name} className="space-y-2">
                    <div className="flex justify-between items-baseline">
                      <span className="font-semibold">{dim.name}</span>
                      <span className="font-mono text-2xl font-bold">{score}</span>
                    </div>
                    <div className="h-1 bg-gray-900 w-full">
                      <div
                        className="h-full bg-white transition-all duration-700"
                        style={{ width: `${score}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Personalised insights */}
            <div className="space-y-6">
              <div className="text-xs font-mono text-gray-500 uppercase tracking-widest border-b border-gray-900 pb-4">
                Your Personalised Insights
              </div>
              {dimensions.map(dim => {
                const score = getDimensionScore(dim.name);
                const insight = getDimensionInsight(dim.name);
                return (
                  <div key={dim.name} className="space-y-3 border border-gray-900 p-6">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-lg">{dim.name}</span>
                      <span className={`font-mono text-sm font-bold ${score >= 75 ? 'text-emerald-400' : score >= 45 ? 'text-blue-400' : 'text-amber-400'}`}>
                        {score >= 75 ? 'Strength' : score >= 45 ? 'Developing' : 'Priority Gap'}
                      </span>
                    </div>
                    <p className="text-gray-400 leading-relaxed">{insight}</p>
                  </div>
                );
              })}
            </div>

            {/* Priority recommendation */}
            <div className="border border-gray-800 p-8 space-y-4">
              <div className="text-xs font-mono text-gray-500 uppercase tracking-widest">
                Your highest-leverage focus area
              </div>
              <h3 className="text-2xl font-bold">{weakestDimension.name}</h3>
              <p className="text-gray-400 leading-relaxed">
                {getDimensionInsight(weakestDimension.name)}
              </p>
            </div>

            {/* CTA */}
            <div className="text-center space-y-6 pt-8 border-t border-gray-900">
              <div className="space-y-2">
                <h3 className="text-3xl font-bold">
                  {totalScore >= 65 ? 'You\'re built for this.' : 'This is where it accelerates.'}
                </h3>
                <p className="text-gray-400 max-w-xl mx-auto text-lg">
                  {totalScore >= 65
                    ? 'Our Mastermind Groups are designed for leaders who are already strong but want to compound further with a peer group that matches their level.'
                    : 'The fastest way to close these gaps isn\'t a course. It\'s being in the room with people who\'ve already solved what you\'re working on.'}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={() => window.location.href = '/mastermind'}
                  className="bg-white text-black hover:bg-gray-100 px-8 py-6 text-lg rounded-none font-semibold"
                >
                  Apply to a Mastermind Group
                </Button>
                <Button
                  onClick={() => window.location.href = '/mastermind'}
                  variant="outline"
                  className="border-gray-700 text-white hover:bg-white hover:text-black px-8 py-6 text-lg rounded-none bg-transparent"
                >
                  Learn More
                </Button>
              </div>

              <button
                onClick={() => {
                  setCurrentStep('intro');
                  setCurrentQuestionIndex(0);
                  setAnswers({});
                  setLeadName('');
                  setLeadEmail('');
                }}
                className="text-xs text-gray-600 font-mono hover:text-gray-400 transition-colors"
              >
                Retake the assessment
              </button>
            </div>

            {/* Community CTA */}
            <div className="text-center space-y-4 pt-8 border-t border-gray-900">
              <p className="text-gray-500 text-sm font-mono uppercase tracking-widest">Free community</p>
              <h3 className="text-2xl font-bold">Join the conversation.</h3>
              <p className="text-gray-400 max-w-lg mx-auto">
                Connect with other innovators, share what you're working on, and keep building — no pitch, no paywall.
              </p>
              <Button
                onClick={() => window.open('https://innovators-serendipity-academy.circle.so/join?invitation_token=baa6111ec67a5c5258aaf755c7ef74ae52d52f9d-ded299f2-3d22-4f8d-bd68-295e6c47a059', '_blank')}
                variant="outline"
                className="border-gray-700 text-white hover:bg-white hover:text-black px-8 py-5 text-base rounded-none bg-transparent"
              >
                Join the Community
              </Button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default InnovatorAssessment;
