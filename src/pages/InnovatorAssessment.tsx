import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { ArrowRight } from 'lucide-react';
import { MastermindInterestForm } from '@/components/MastermindInterestForm';

type QuestionType = 'scale' | 'choice' | 'binary';

interface Question {
  id: string;
  text: string;
  type: QuestionType;
  options?: { value: number; label: string }[];
  category: string;
}

const questions: Question[] = [
  // Self-Awareness
  {
    id: 'q1',
    text: 'When was the last time you changed your mind about something important?',
    type: 'choice',
    options: [
      { value: 5, label: 'This week' },
      { value: 4, label: 'This month' },
      { value: 3, label: 'This quarter' },
      { value: 2, label: 'This year' },
      { value: 1, label: 'Can\'t remember' },
    ],
    category: 'Self-Awareness'
  },
  {
    id: 'q2',
    text: 'Someone calls you out in a meeting for being wrong. Your honest first reaction:',
    type: 'choice',
    options: [
      { value: 1, label: 'Defend my position immediately' },
      { value: 3, label: 'Feel defensive but try to listen' },
      { value: 5, label: 'Genuinely curious about what I missed' },
    ],
    category: 'Self-Awareness'
  },
  {
    id: 'q3',
    text: 'Do you actively seek feedback that makes you uncomfortable?',
    type: 'binary',
    category: 'Self-Awareness'
  },
  {
    id: 'q4',
    text: 'What percentage of your "failures" do you document and analyze?',
    type: 'choice',
    options: [
      { value: 5, label: 'Almost all (80%+)' },
      { value: 4, label: 'Most (60-80%)' },
      { value: 3, label: 'Some (40-60%)' },
      { value: 2, label: 'Few (20-40%)' },
      { value: 1, label: 'Rarely (under 20%)' },
    ],
    category: 'Self-Awareness'
  },

  // Peer Ecosystem
  {
    id: 'q5',
    text: 'How many people in your network have achieved what you\'re trying to accomplish?',
    type: 'choice',
    options: [
      { value: 5, label: '10+ people' },
      { value: 4, label: '5-9 people' },
      { value: 3, label: '2-4 people' },
      { value: 2, label: '1 person' },
      { value: 1, label: 'None' },
    ],
    category: 'Peer Ecosystem'
  },
  {
    id: 'q6',
    text: 'Your inner circle mostly:',
    type: 'choice',
    options: [
      { value: 1, label: 'Validates my ideas and makes me feel good' },
      { value: 3, label: 'Mix of validation and challenge' },
      { value: 5, label: 'Challenges my thinking and pushes me' },
    ],
    category: 'Peer Ecosystem'
  },
  {
    id: 'q7',
    text: 'In the past month, how many people outside your industry did you have deep conversations with?',
    type: 'choice',
    options: [
      { value: 5, label: '5+' },
      { value: 4, label: '3-4' },
      { value: 3, label: '1-2' },
      { value: 1, label: 'None' },
    ],
    category: 'Peer Ecosystem'
  },
  {
    id: 'q8',
    text: 'Do you give more value to your network than you take?',
    type: 'binary',
    category: 'Peer Ecosystem'
  },

  // Experimentation Mindset
  {
    id: 'q9',
    text: 'Before making a major decision, you typically:',
    type: 'choice',
    options: [
      { value: 1, label: 'Analyze until I\'m certain, then commit' },
      { value: 3, label: 'Get pretty confident, then go for it' },
      { value: 5, label: 'Run a small test first, learn, iterate' },
    ],
    category: 'Experimentation'
  },
  {
    id: 'q10',
    text: 'How many experiments (tests, pilots, prototypes) did you run last quarter?',
    type: 'choice',
    options: [
      { value: 5, label: '10+' },
      { value: 4, label: '5-9' },
      { value: 3, label: '2-4' },
      { value: 2, label: '1' },
      { value: 1, label: 'None' },
    ],
    category: 'Experimentation'
  },
  {
    id: 'q11',
    text: 'When something fails, your team learns from it systematically',
    type: 'binary',
    category: 'Experimentation'
  },
  {
    id: 'q12',
    text: 'You track metrics that actually matter, not just what\'s easy to measure',
    type: 'binary',
    category: 'Experimentation'
  },

  // Entrepreneurial Orientation
  {
    id: 'q13',
    text: 'When you see a problem, your first instinct is:',
    type: 'choice',
    options: [
      { value: 1, label: 'Hope someone else fixes it' },
      { value: 3, label: 'Complain about it or work around it' },
      { value: 5, label: 'See if there\'s a business opportunity' },
    ],
    category: 'Entrepreneurial'
  },
  {
    id: 'q14',
    text: 'How comfortable are you making decisions with incomplete information?',
    type: 'scale',
    category: 'Entrepreneurial'
  },
  {
    id: 'q15',
    text: 'You think in ecosystems and platforms, not just products',
    type: 'binary',
    category: 'Entrepreneurial'
  },
  {
    id: 'q16',
    text: 'In the past year, how many times did you create value before asking for anything in return?',
    type: 'choice',
    options: [
      { value: 5, label: 'Constantly, it\'s my default' },
      { value: 4, label: 'Often (10+ times)' },
      { value: 3, label: 'Sometimes (5-9 times)' },
      { value: 2, label: 'Rarely (1-4 times)' },
      { value: 1, label: 'Almost never' },
    ],
    category: 'Entrepreneurial'
  },

  // Learning Depth
  {
    id: 'q17',
    text: 'In the past 6 months, name one deeply-held belief you challenged with evidence',
    type: 'choice',
    options: [
      { value: 5, label: 'I can name several' },
      { value: 3, label: 'I can think of one' },
      { value: 1, label: 'I can\'t think of any' },
    ],
    category: 'Learning'
  },
  {
    id: 'q18',
    text: 'When learning something new, you prioritize:',
    type: 'choice',
    options: [
      { value: 1, label: 'Getting certified or credentialed' },
      { value: 3, label: 'Reading and understanding theory' },
      { value: 5, label: 'Doing it and learning from experience' },
    ],
    category: 'Learning'
  },
  {
    id: 'q19',
    text: 'You can teach what you know effectively to others',
    type: 'binary',
    category: 'Learning'
  },
  {
    id: 'q20',
    text: 'How often do you block time for deep reflection (not just action)?',
    type: 'choice',
    options: [
      { value: 5, label: 'Daily' },
      { value: 4, label: 'Weekly' },
      { value: 3, label: 'Monthly' },
      { value: 2, label: 'Quarterly' },
      { value: 1, label: 'Rarely' },
    ],
    category: 'Learning'
  },
];

const InnovatorAssessment = () => {
  const [currentStep, setCurrentStep] = useState<'intro' | 'assessment' | 'results'>('intro');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [fadeIn, setFadeIn] = useState(true);

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  const handleAnswer = (value: number) => {
    setAnswers(prev => ({ ...prev, [currentQuestion.id]: value }));

    setTimeout(() => {
      if (currentQuestionIndex < questions.length - 1) {
        setFadeIn(false);
        setTimeout(() => {
          setCurrentQuestionIndex(prev => prev + 1);
          setFadeIn(true);
        }, 150);
      } else {
        setFadeIn(false);
        setTimeout(() => {
          setCurrentStep('results');
          setFadeIn(true);
        }, 150);
      }
    }, 300);
  };

  const calculateScore = () => {
    const total = Object.values(answers).reduce((sum, val) => sum + val, 0);
    const maxPossible = questions.length * 5;
    return Math.round((total / maxPossible) * 100);
  };

  const getLevel = (score: number) => {
    if (score >= 80) return { label: 'Trailblazer', desc: 'You\'re ready for elite peer learning', color: 'text-emerald-500' };
    if (score >= 65) return { label: 'Catalyst', desc: 'Strong foundation, high growth potential', color: 'text-blue-500' };
    if (score >= 50) return { label: 'Builder', desc: 'Developing capabilities, clear path forward', color: 'text-violet-500' };
    return { label: 'Explorer', desc: 'Early journey, huge opportunity ahead', color: 'text-amber-500' };
  };

  const totalScore = currentStep === 'results' ? calculateScore() : 0;
  const level = currentStep === 'results' ? getLevel(totalScore) : null;

  useEffect(() => {
    if (currentStep !== 'assessment') return;

    const handleKeyPress = (e: KeyboardEvent) => {
      if (currentQuestion.type === 'binary') {
        if (e.key === 'y' || e.key === 'Y') handleAnswer(5);
        if (e.key === 'n' || e.key === 'N') handleAnswer(1);
      }
      if (currentQuestion.type === 'scale') {
        const num = parseInt(e.key);
        if (num >= 1 && num <= 5) handleAnswer(num);
      }
    };

    window.addEventListener('keypress', handleKeyPress);
    return () => window.removeEventListener('keypress', handleKeyPress);
  }, [currentStep, currentQuestionIndex]);

  return (
    <div className="min-h-screen bg-black text-white">
      {/* INTRO */}
      {currentStep === 'intro' && (
        <div className="min-h-screen flex items-center justify-center p-6">
          <div className="max-w-2xl text-center space-y-8">
            <div className="space-y-4">
              <h1 className="text-6xl md:text-7xl font-bold tracking-tight">
                How ready are you?
              </h1>
              <p className="text-xl text-gray-400">
                20 questions. 5 minutes.
              </p>
            </div>

            <Button
              onClick={() => { setCurrentStep('assessment'); setFadeIn(true); }}
              className="bg-white text-black hover:bg-gray-100 px-8 py-6 text-lg rounded-none font-medium"
            >
              Start
            </Button>
          </div>
        </div>
      )}

      {/* ASSESSMENT */}
      {currentStep === 'assessment' && currentQuestion && (
        <div className="min-h-screen flex flex-col">
          {/* Progress */}
          <div className="fixed top-0 left-0 right-0 h-1 bg-gray-900 z-50">
            <div
              className="h-full bg-white transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex-1 flex items-center justify-center p-6">
            <div className={`max-w-3xl w-full space-y-12 transition-all duration-150 ${fadeIn ? 'opacity-100' : 'opacity-0'}`}>
              {/* Question Number */}
              <div className="text-sm text-gray-500 font-mono">
                {currentQuestionIndex + 1} / {questions.length}
              </div>

              {/* Question */}
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                {currentQuestion.text}
              </h2>

              {/* Answers */}
              <div className="space-y-3">
                {currentQuestion.type === 'binary' ? (
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      onClick={() => handleAnswer(5)}
                      className="p-8 border border-gray-800 hover:border-white hover:bg-white hover:text-black transition-all duration-200 text-left"
                    >
                      <div className="text-2xl font-bold">Yes</div>
                    </button>
                    <button
                      onClick={() => handleAnswer(1)}
                      className="p-8 border border-gray-800 hover:border-white hover:bg-white hover:text-black transition-all duration-200 text-left"
                    >
                      <div className="text-2xl font-bold">No</div>
                    </button>
                  </div>
                ) : currentQuestion.type === 'scale' ? (
                  <div className="space-y-3">
                    {[
                      { value: 5, label: 'Very comfortable' },
                      { value: 4, label: 'Comfortable' },
                      { value: 3, label: 'Neutral' },
                      { value: 2, label: 'Uncomfortable' },
                      { value: 1, label: 'Very uncomfortable' },
                    ].map(option => (
                      <button
                        key={option.value}
                        onClick={() => handleAnswer(option.value)}
                        className="w-full p-6 border border-gray-800 hover:border-white hover:bg-white hover:text-black transition-all duration-200 text-left"
                      >
                        <div className="text-xl">{option.label}</div>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {currentQuestion.options?.map(option => (
                      <button
                        key={option.value}
                        onClick={() => handleAnswer(option.value)}
                        className="w-full p-6 border border-gray-800 hover:border-white hover:bg-white hover:text-black transition-all duration-200 text-left group"
                      >
                        <div className="text-xl">{option.label}</div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Hint */}
              <div className="text-sm text-gray-600 font-mono">
                {currentQuestion.type === 'binary' ? 'Press Y or N' : 'Click to select'}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* RESULTS */}
      {currentStep === 'results' && level && (
        <div className={`min-h-screen flex items-center justify-center p-6 transition-all duration-300 ${fadeIn ? 'opacity-100' : 'opacity-0'}`}>
          <div className="max-w-4xl w-full space-y-16">
            {/* Score */}
            <div className="space-y-6 text-center">
              <div className="space-y-2">
                <div className="text-8xl md:text-9xl font-bold tracking-tighter">
                  {totalScore}
                </div>
                <div className="text-gray-500 text-sm font-mono">
                  INNOVATION READINESS SCORE
                </div>
              </div>

              <div className="space-y-2">
                <div className={`text-4xl font-bold ${level.color}`}>
                  {level.label}
                </div>
                <div className="text-xl text-gray-400">
                  {level.desc}
                </div>
              </div>
            </div>

            {/* Breakdown */}
            <div className="grid md:grid-cols-5 gap-8 pt-8 border-t border-gray-900">
              {[
                { name: 'Self-Awareness', cat: 'Self-Awareness' },
                { name: 'Network', cat: 'Peer Ecosystem' },
                { name: 'Experiments', cat: 'Experimentation' },
                { name: 'Entrepreneurial', cat: 'Entrepreneurial' },
                { name: 'Learning', cat: 'Learning' },
              ].map((dim) => {
                const dimQuestions = questions.filter(q => q.category === dim.cat);
                const dimAnswers = dimQuestions.map(q => answers[q.id] || 0);
                const dimScore = Math.round((dimAnswers.reduce((a, b) => a + b, 0) / (dimQuestions.length * 5)) * 100);

                return (
                  <div key={dim.name} className="space-y-3">
                    <div className="text-5xl font-bold">{dimScore}</div>
                    <div className="text-sm text-gray-500 uppercase tracking-wider">
                      {dim.name}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* CTA */}
            <div className="pt-8 space-y-6 text-center">
              <div className="space-y-2">
                <h3 className="text-3xl font-bold">
                  {totalScore >= 65 ? 'You\'re ready' : 'Ready to accelerate?'}
                </h3>
                <p className="text-gray-400 max-w-2xl mx-auto">
                  {totalScore >= 65
                    ? 'Join our Mastermind Groups to learn with other high-performers'
                    : 'Our Mastermind Groups will help you level up faster'}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={() => setIsFormOpen(true)}
                  className="bg-white text-black hover:bg-gray-100 px-8 py-6 text-lg rounded-none font-medium"
                >
                  Apply Now
                </Button>
                <Button
                  onClick={() => window.location.href = '/mastermind'}
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-black px-8 py-6 text-lg rounded-none font-medium"
                >
                  Learn More
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="sr-only">Apply</DialogTitle>
          </DialogHeader>
          <MastermindInterestForm language="en" />
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default InnovatorAssessment;
