import { useState } from 'react';
import Navbar from '@/components/Navbar';
import FooterDE from '@/components/FooterDE';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { CheckCircle2, ArrowRight, BarChart3, TrendingUp, AlertCircle, Sparkles } from 'lucide-react';
import { MastermindInterestForm } from '@/components/MastermindInterestForm';

interface Question {
  id: string;
  text: string;
  category: string;
}

const questions: Question[] = [
  // SELBSTBEWUSSTSEIN (6 Fragen)
  { id: 'sa1', text: 'Ich hinterfrage regelmäßig meine eigenen Annahmen und mentalen Modelle', category: 'Selbstbewusstsein' },
  { id: 'sa2', text: 'Ich kann meine Kernwerte artikulieren und wie sie meine Entscheidungen leiten', category: 'Selbstbewusstsein' },
  { id: 'sa3', text: 'Ich suche aktiv nach Feedback, auch wenn es unangenehm ist', category: 'Selbstbewusstsein' },
  { id: 'sa4', text: 'Ich erkenne, wenn das Ego effektive Führung behindert', category: 'Selbstbewusstsein' },
  { id: 'sa5', text: 'Ich verstehe meine Trigger und kann emotionale Reaktionen in kritischen Situationen managen', category: 'Selbstbewusstsein' },
  { id: 'sa6', text: 'Ich investiere Zeit in reflektierende Praktiken (Journaling, Meditation, Coaching)', category: 'Selbstbewusstsein' },

  // PEER-ÖKOSYSTEM (6 Fragen)
  { id: 'pe1', text: 'Ich bin von Menschen umgeben, die mich herausfordern, nicht nur bestätigen', category: 'Peer-Ökosystem' },
  { id: 'pe2', text: 'Ich habe vertrauenswürdige Berater, die bereits erreicht haben, was ich anstrebe', category: 'Peer-Ökosystem' },
  { id: 'pe3', text: 'Ich nehme aktiv an Communities teil, die mein Denken beschleunigen', category: 'Peer-Ökosystem' },
  { id: 'pe4', text: 'Ich gebe zurück, indem ich andere mentoriere und ihr Wachstum unterstütze', category: 'Peer-Ökosystem' },
  { id: 'pe5', text: 'Ich schaffe Raum für serendipitäre Verbindungen, die Innovation auslösen', category: 'Peer-Ökosystem' },
  { id: 'pe6', text: 'Ich tausche mich regelmäßig mit Menschen außerhalb meiner Branche oder Domäne aus', category: 'Peer-Ökosystem' },

  // EXPERIMENTIER-MINDSET (6 Fragen)
  { id: 'em1', text: 'Ich betrachte Misserfolge als Datenpunkte, nicht als Niederlagen', category: 'Experimentier-Mindset' },
  { id: 'em2', text: 'Ich führe kleine Experimente durch, bevor ich große Verpflichtungen eingehe', category: 'Experimentier-Mindset' },
  { id: 'em3', text: 'Ich messe, was wichtig ist, nicht nur was einfach zu tracken ist', category: 'Experimentier-Mindset' },
  { id: 'em4', text: 'Ich iteriere schnell basierend auf realem Feedback', category: 'Experimentier-Mindset' },
  { id: 'em5', text: 'Ich balanciere visionäres Denken mit praktischer Umsetzung', category: 'Experimentier-Mindset' },
  { id: 'em6', text: 'Ich dokumentiere Learnings aus Erfolgen und Misserfolgen', category: 'Experimentier-Mindset' },

  // UNTERNEHMERISCHE ORIENTIERUNG (6 Fragen)
  { id: 'eo1', text: 'Ich identifiziere Chancen, wo andere nur Probleme sehen', category: 'Unternehmerische Orientierung' },
  { id: 'eo2', text: 'Ich gehe kalkulierte Risiken ein, anstatt auf Gewissheit zu warten', category: 'Unternehmerische Orientierung' },
  { id: 'eo3', text: 'Ich baue und nutze Ressourcen kreativ, anstatt sie nur zu konsumieren', category: 'Unternehmerische Orientierung' },
  { id: 'eo4', text: 'Ich denke in Systemen und Ökosystemen, nicht in isolierten Lösungen', category: 'Unternehmerische Orientierung' },
  { id: 'eo5', text: 'Ich schaffe Wert, bevor ich ihn einfordere', category: 'Unternehmerische Orientierung' },
  { id: 'eo6', text: 'Ich fühle mich wohl mit Ambiguität und unvollständigen Informationen', category: 'Unternehmerische Orientierung' },

  // LERNTIEFE (6 Fragen)
  { id: 'dl1', text: 'Ich priorisiere erfahrungsbasiertes Lernen über das Sammeln von Zertifikaten', category: 'Lerntiefe' },
  { id: 'dl2', text: 'Ich kann mein Wissen anderen effektiv vermitteln', category: 'Lerntiefe' },
  { id: 'dl3', text: 'Ich verbinde Erkenntnisse über Disziplinen und Domänen hinweg', category: 'Lerntiefe' },
  { id: 'dl4', text: 'Ich nehme mir Zeit für tiefe Reflexion, nicht nur für Action', category: 'Lerntiefe' },
  { id: 'dl5', text: 'Ich hinterfrage konventionelle Weisheit mit evidenzbasiertem Denken', category: 'Lerntiefe' },
  { id: 'dl6', text: 'Ich suche aktiv nach Perspektiven, die meiner Weltanschauung widersprechen', category: 'Lerntiefe' },
];

const InnovatorAssessmentDE = () => {
  const [currentStep, setCurrentStep] = useState<'intro' | 'assessment' | 'results'>('intro');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isFormOpen, setIsFormOpen] = useState(false);

  const handleAnswerChange = (questionId: string, value: number) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const calculateScores = () => {
    const categoryScores: Record<string, { total: number; count: number }> = {};

    questions.forEach(q => {
      const score = answers[q.id] || 0;
      if (!categoryScores[q.category]) {
        categoryScores[q.category] = { total: 0, count: 0 };
      }
      categoryScores[q.category].total += score;
      categoryScores[q.category].count += 1;
    });

    const scores = Object.entries(categoryScores).map(([category, data]) => ({
      category,
      score: Math.round((data.total / (data.count * 5)) * 100),
      rawScore: data.total,
      maxScore: data.count * 5
    }));

    const totalScore = Math.round(scores.reduce((sum, s) => sum + s.score, 0) / scores.length);

    return { categoryScores: scores, totalScore };
  };

  const getScoreLevel = (score: number): { level: string; color: string; description: string } => {
    if (score >= 80) {
      return {
        level: 'Vorreiter',
        color: 'from-green-500 to-emerald-600',
        description: 'Sie agieren auf Elite-Niveau. Sie sind bereit für Peer-to-Peer Learning mit anderen High-Performern.'
      };
    } else if (score >= 60) {
      return {
        level: 'Beschleuniger',
        color: 'from-blue-500 to-indigo-600',
        description: 'Sie haben starke Fundamente und klare Wachstumsbereiche. Eine Mastermind-Gruppe würde Ihre Entwicklung erheblich beschleunigen.'
      };
    } else if (score >= 40) {
      return {
        level: 'Aufbauer',
        color: 'from-amber-500 to-orange-600',
        description: 'Sie entwickeln Schlüsselkompetenzen. Strukturiertes Peer-Learning würde Ihnen helfen, schneller aufzusteigen.'
      };
    } else {
      return {
        level: 'Entdecker',
        color: 'from-purple-500 to-pink-600',
        description: 'Sie stehen am Anfang einer transformativen Reise. Community-Support und Expertenanleitung sind essenziell.'
      };
    }
  };

  const startAssessment = () => {
    setCurrentStep('assessment');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const submitAssessment = () => {
    setCurrentStep('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const allQuestionsAnswered = questions.every(q => answers[q.id] !== undefined);
  const progress = (Object.keys(answers).length / questions.length) * 100;

  const { categoryScores, totalScore } = currentStep === 'results' ? calculateScores() : { categoryScores: [], totalScore: 0 };
  const scoreLevel = currentStep === 'results' ? getScoreLevel(totalScore) : null;

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 to-gray-100">
      <Navbar />

      {/* INTRO SECTION */}
      {currentStep === 'intro' && (
        <section className="flex-1 pt-32 pb-20">
          <div className="container max-w-4xl mx-auto px-6">
            <div className="text-center mb-12">
              <Badge className="mb-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2 text-sm">
                Kostenlose Bewertung
              </Badge>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900">
                Innovator Readiness
                <span className="block bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  Assessment
                </span>
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
                Entdecken Sie Ihr Innovations-Reifegrad über 5 kritische Dimensionen.
                Erhalten Sie personalisierte Insights und Empfehlungen zur Beschleunigung Ihres Wachstums.
              </p>
            </div>

            <div className="bg-white rounded-3xl shadow-2xl p-10 mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Was Sie entdecken werden:</h2>
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <BarChart3 className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Ihr Innovations-Score</h3>
                    <p className="text-sm text-gray-600">Quantifizierte Bewertung über 5 Schlüsseldimensionen</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-indigo-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Wachstumschancen</h3>
                    <p className="text-sm text-gray-600">Spezifische Bereiche, in denen Sie sich verbessern können</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Personalisierte Insights</h3>
                    <p className="text-sm text-gray-600">Maßgeschneiderte Empfehlungen basierend auf Ihrem Profil</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Aktionsplan</h3>
                    <p className="text-sm text-gray-600">Nächste Schritte zur Beschleunigung Ihrer Entwicklung</p>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Die 5 Dimensionen:</h3>
                <div className="grid gap-3">
                  {['Selbstbewusstsein', 'Peer-Ökosystem', 'Experimentier-Mindset', 'Unternehmerische Orientierung', 'Lerntiefe'].map((dim, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                        {idx + 1}
                      </div>
                      <span className="font-medium text-gray-900">{dim}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="text-center">
              <Button
                onClick={startAssessment}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-12 py-6 text-lg rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                Assessment Starten
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <p className="text-sm text-gray-500 mt-4">Dauert 5-7 Minuten • 30 Fragen</p>
            </div>
          </div>
        </section>
      )}

      {/* ASSESSMENT SECTION */}
      {currentStep === 'assessment' && (
        <section className="flex-1 pt-32 pb-20">
          <div className="container max-w-4xl mx-auto px-6">
            {/* Progress Bar */}
            <div className="mb-12">
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-medium text-gray-700">
                  {Object.keys(answers).length} von {questions.length} Fragen
                </span>
                <span className="text-sm font-medium text-gray-700">
                  {Math.round(progress)}% abgeschlossen
                </span>
              </div>
              <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-600 to-indigo-600 transition-all duration-500 rounded-full"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <h1 className="text-4xl font-bold text-gray-900 mb-8">Bewerten Sie sich ehrlich</h1>
            <p className="text-lg text-gray-600 mb-12">
              Bewerten Sie für jede Aussage, wie zutreffend sie für Sie aktuell ist: 1 = Gar nicht, 5 = Vollkommen zutreffend
            </p>

            {/* Questions by Category */}
            {['Selbstbewusstsein', 'Peer-Ökosystem', 'Experimentier-Mindset', 'Unternehmerische Orientierung', 'Lerntiefe'].map((category, catIdx) => {
              const categoryQuestions = questions.filter(q => q.category === category);
              return (
                <div key={catIdx} className="mb-12 bg-white rounded-3xl shadow-xl p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full flex items-center justify-center font-bold">
                      {catIdx + 1}
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">{category}</h2>
                  </div>

                  <div className="space-y-6">
                    {categoryQuestions.map((question, qIdx) => (
                      <div key={question.id} className="border-b border-gray-100 pb-6 last:border-0 last:pb-0">
                        <p className="text-gray-900 font-medium mb-4">{question.text}</p>
                        <div className="flex gap-3">
                          {[1, 2, 3, 4, 5].map(value => (
                            <button
                              key={value}
                              onClick={() => handleAnswerChange(question.id, value)}
                              className={`flex-1 py-3 rounded-lg border-2 transition-all duration-200 font-semibold ${
                                answers[question.id] === value
                                  ? 'border-blue-600 bg-blue-50 text-blue-700 shadow-md scale-105'
                                  : 'border-gray-200 hover:border-gray-300 text-gray-600 hover:bg-gray-50'
                              }`}
                            >
                              {value}
                            </button>
                          ))}
                        </div>
                        <div className="flex justify-between mt-2 text-xs text-gray-500 px-1">
                          <span>Gar nicht</span>
                          <span>Vollkommen zutreffend</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}

            {/* Submit Button */}
            <div className="text-center mt-12">
              {!allQuestionsAnswered && (
                <div className="flex items-center justify-center gap-2 text-amber-600 mb-4">
                  <AlertCircle className="w-5 h-5" />
                  <span className="text-sm font-medium">Bitte beantworten Sie alle Fragen, um Ihre Ergebnisse zu sehen</span>
                </div>
              )}
              <Button
                onClick={submitAssessment}
                disabled={!allQuestionsAnswered}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-12 py-6 text-lg rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                Ergebnisse Anzeigen
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* RESULTS SECTION */}
      {currentStep === 'results' && scoreLevel && (
        <section className="flex-1 pt-32 pb-20">
          <div className="container max-w-6xl mx-auto px-6">
            {/* Overall Score */}
            <div className="text-center mb-12">
              <Badge className="mb-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2 text-sm">
                Ihre Ergebnisse
              </Badge>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900">
                Sie sind ein <span className={`bg-gradient-to-r ${scoreLevel.color} bg-clip-text text-transparent`}>{scoreLevel.level}</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
                {scoreLevel.description}
              </p>
              <div className="inline-block bg-white rounded-3xl shadow-2xl p-8">
                <div className="text-7xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-2">
                  {totalScore}
                </div>
                <div className="text-sm uppercase tracking-wider text-gray-500 font-semibold">
                  Gesamt-Innovations-Score
                </div>
              </div>
            </div>

            {/* Category Breakdown */}
            <div className="bg-white rounded-3xl shadow-2xl p-10 mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Ihre Dimensions-Scores</h2>
              <div className="space-y-6">
                {categoryScores.map((cat, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold text-gray-900">{cat.category}</span>
                      <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                        {cat.score}
                      </span>
                    </div>
                    <div className="w-full h-4 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 transition-all duration-1000 rounded-full"
                        style={{ width: `${cat.score}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Insights & Recommendations */}
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-8 border-2 border-green-200">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Ihre Stärken</h3>
                <ul className="space-y-3">
                  {categoryScores
                    .filter(c => c.score >= 70)
                    .slice(0, 3)
                    .map((cat, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">
                          <strong>{cat.category}:</strong> Sie brillieren in diesem Bereich
                        </span>
                      </li>
                    ))}
                  {categoryScores.filter(c => c.score >= 70).length === 0 && (
                    <li className="text-gray-600">Vervollständigen Sie das Assessment, um Ihre Stärken zu identifizieren</li>
                  )}
                </ul>
              </div>

              <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl p-8 border-2 border-amber-200">
                <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center mb-4">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Wachstumschancen</h3>
                <ul className="space-y-3">
                  {categoryScores
                    .filter(c => c.score < 70)
                    .slice(0, 3)
                    .map((cat, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <ArrowRight className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">
                          <strong>{cat.category}:</strong> Entwicklungsbereich mit hoher Wirkung
                        </span>
                      </li>
                    ))}
                </ul>
              </div>
            </div>

            {/* CTA Section */}
            <div className="bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 rounded-3xl p-12 text-center text-white shadow-2xl">
              <h2 className="text-4xl font-bold mb-4">Bereit für den nächsten Level?</h2>
              <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                {totalScore >= 60
                  ? "Sie sind bereit für Elite Peer-to-Peer Learning. Treten Sie unseren Mastermind-Gruppen bei, um Ihr Wachstum mit anderen High-Performern zu beschleunigen."
                  : "Unsere Mastermind-Gruppen bieten die Struktur, Community und Expertenanleitung, um diese kritischen Fähigkeiten schnell zu entwickeln."}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button
                  onClick={() => setIsFormOpen(true)}
                  className="bg-white text-blue-900 hover:bg-gray-100 px-10 py-6 text-lg rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
                >
                  Zu Mastermind-Gruppen Anmelden
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button
                  onClick={() => window.location.href = '/de/mastermind'}
                  variant="outline"
                  className="border-2 border-white text-white hover:bg-white/10 px-10 py-6 text-lg rounded-full"
                >
                  Mehr Erfahren
                </Button>
              </div>
              <p className="text-sm text-blue-200 mt-6">
                Begrenzte Plätze verfügbar • Laufende Anmeldung • Nächste Kohorte startet bald
              </p>
            </div>
          </div>
        </section>
      )}

      <FooterDE />

      {/* Interest Form Modal */}
      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="sr-only">Interesse anmelden</DialogTitle>
          </DialogHeader>
          <MastermindInterestForm language="de" />
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default InnovatorAssessmentDE;
