import { useEffect, useState } from 'react';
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
import { CheckCircle2, Users, Target, Lightbulb, TrendingUp, Calendar, Award, ArrowRight, ChevronDown, ChevronUp, MessageCircle, Brain, Quote, X, Lock } from 'lucide-react';
import { MastermindFloatingButton } from '@/components/MastermindFloatingButton';
import { MastermindInterestForm } from '@/components/MastermindInterestForm';

const MastermindDE = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative pt-32 pb-64 bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800 text-white overflow-hidden">
        {/* Background Image Overlay */}
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1920&q=80"
            alt="Business meeting"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Geometric Background Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-500 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-purple-500 rounded-full blur-3xl"></div>
        </div>

        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>

        <div className="container max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-blue-500/20 text-blue-300 border-blue-400/30 hover:bg-blue-500/30 transition-all duration-300 px-4 py-1.5">
              12-monatige Mastermind Groups
            </Badge>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Dein innerer Kreis für <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">äußere Wirkung</span>
            </h1>

            <p className="text-xl md:text-2xl mb-12 text-gray-300 leading-relaxed max-w-3xl mx-auto">
              Wir bringen mutige Professionals, Innovatoren und Change Maker zusammen, die wachsen wollen. Unsere Mastermind Groups sind klein, divers und für echte Transformation konzipiert – im Business und im Leben.
            </p>

            {/* Trust Bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
              <div className="flex items-center justify-center gap-3">
                <Award className="w-5 h-5 text-blue-300" />
                <div>
                  <div className="text-white font-semibold text-sm">EDUQUA-zertifiziert</div>
                  <div className="text-xs text-gray-400">Schweizer Qualität</div>
                </div>
              </div>
              <div className="flex items-center justify-center gap-3">
                <Users className="w-5 h-5 text-indigo-300" />
                <div>
                  <div className="text-white font-semibold text-sm">6 Plätze</div>
                  <div className="text-xs text-gray-400">Pro Gruppe</div>
                </div>
              </div>
              <div className="flex items-center justify-center gap-3">
                <Calendar className="w-5 h-5 text-purple-300" />
                <div>
                  <div className="text-white font-semibold text-sm">TBA</div>
                  <div className="text-xs text-gray-400">Startdatum</div>
                </div>
              </div>
              <div className="flex items-center justify-center gap-3">
                <TrendingUp className="w-5 h-5 text-amber-300" />
                <div>
                  <div className="text-white font-semibold text-sm">12 Monate</div>
                  <div className="text-xs text-gray-400">Transformation</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Wave */}
        <div className="absolute bottom-0 left-0 right-0" style={{ marginBottom: '-1px' }}>
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full block">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="rgb(249, 250, 251)"/>
          </svg>
        </div>
      </section>

      {/* PROBLEM SECTION - Asymmetric Split Layout */}
      <section className="py-24 bg-gray-50 relative" style={{ marginTop: '-1px' }}>
        <div className="container max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left - Testimonial */}
            <div className="relative">
              <div className="absolute -top-6 -left-6 w-72 h-72 bg-blue-200 rounded-full opacity-20 blur-3xl"></div>
              <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-12 shadow-2xl">
                <Quote className="w-16 h-16 text-blue-400 mb-6" />
                <blockquote className="text-2xl text-white font-medium leading-relaxed mb-6">
                  "Durchbrüche passieren nicht in Isolation. Sie entstehen, wenn unterschiedliche Perspektiven in einem Raum zusammenkommen, der auf Ehrlichkeit aufgebaut ist"
                </blockquote>
                <div className="flex items-center gap-4">
                  <img src="/assets/elisabeth.png" alt="Elisabeth Drzaic-Lang" className="w-16 h-16 rounded-full object-cover border-2 border-blue-400" />
                  <div>
                    <div className="text-white font-semibold">Elisabeth Drzaic-Lang</div>
                    <div className="text-gray-400">Leiterin der Academy und Chair</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Content Column */}
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12">
                Ein vertrauensvoller Raum für echtes Leadership-Wachstum
              </h2>

              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center flex-shrink-0 shadow-lg">
                    <Users className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">Sicheres, vertrauliches Umfeld</h3>
                    <p className="text-gray-600 leading-relaxed text-lg">
                      Ein Raum für offenen Dialog, Reflexion und echtes Problem-Solving. Du triffst dich regelmäßig über 12 Monate, begleitet von erfahrenen Chairs, die wissen, was es bedeutet, durch Veränderung zu führen.
                    </p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center flex-shrink-0 shadow-lg">
                    <Target className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">Arbeite an echten Herausforderungen</h3>
                    <p className="text-gray-600 leading-relaxed text-lg">
                      Gewinne Einblicke und Accountability von deinen Peers. Reflektiere tief, werde konstruktiv herausgefordert und wachse nachhaltig mit Leadern, die ähnliche Komplexität navigieren.
                    </p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center flex-shrink-0 shadow-lg">
                    <Lightbulb className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">Individuelles Coaching</h3>
                    <p className="text-gray-600 leading-relaxed text-lg">
                      Zwischen den Gruppensitzungen bietet dein Chair individuelles Coaching, um deine Learnings direkt auf deine Führung und dein Business anzuwenden.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-10 p-6 bg-white rounded-2xl border-l-4 border-blue-500 shadow-lg">
                <p className="text-xl text-gray-700 font-medium italic">
                  Wachstum geschieht gemeinsam. Tritt einem Kreis bei, der für Transformation konzipiert ist, persönlich und beruflich.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* IMPACT NUMBERS SECTION - Sophisticated Design */}
      <section className="py-20 bg-white relative">
        <div className="container max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-6xl font-bold text-gray-900 mb-2">12</div>
              <div className="text-sm uppercase tracking-wider text-gray-500 font-semibold">Gruppensessions</div>
            </div>
            <div className="text-center">
              <div className="text-6xl font-bold text-gray-900 mb-2">24</div>
              <div className="text-sm uppercase tracking-wider text-gray-500 font-semibold">Stunden 1:1 Coaching</div>
            </div>
            <div className="text-center">
              <div className="text-6xl font-bold text-gray-900 mb-2">∞</div>
              <div className="text-sm uppercase tracking-wider text-gray-500 font-semibold">Alumni-Netzwerk-Zugang</div>
            </div>
          </div>
        </div>
      </section>

      {/* SOLUTION SECTION - Bento Grid Layout */}
      <section className="py-24 bg-gray-50">
        <div className="container max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Ein Kreis, der zu dir passt. Ein Jahr, das dich transformiert.
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Mastermind Groups bringen 6 sorgfältig ausgewählte Professionals für 12 Monate tiefes Peer-Learning zusammen.
            </p>
          </div>

          {/* Bento Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Large Card - Monthly Sessions */}
            <div className="lg:col-span-2 bg-gradient-to-br from-blue-500 to-blue-600 rounded-3xl p-10 text-white shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center mb-6">
                  <Users className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-bold mb-3">Monatlicher Mastermind-Workshop</h3>
                <p className="text-xl text-blue-100 mb-6">1 Session pro Monat</p>
                <ul className="space-y-3 text-lg">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 mt-0.5 flex-shrink-0" />
                    <span>Bearbeite deine echten Herausforderungen mit deiner Peer-Gruppe</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 mt-0.5 flex-shrink-0" />
                    <span>Erhalte konstruktives Feedback und frische Perspektiven</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 mt-0.5 flex-shrink-0" />
                    <span>Strukturierte Problemlösung mit Accountability</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Tall Card - 1:1 Coaching */}
            <div className="lg:row-span-2 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl p-10 text-white shadow-2xl relative overflow-hidden">
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
              <div className="relative h-full flex flex-col">
                <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center mb-6">
                  <MessageCircle className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-bold mb-3">1:1 Chair-Coaching</h3>
                <p className="text-xl text-indigo-100 mb-6">2 Stunden pro Monat</p>
                <ul className="space-y-3 text-lg flex-grow">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 mt-0.5 flex-shrink-0" />
                    <span>Persönliche Begleitung vor & nach Sessions</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 mt-0.5 flex-shrink-0" />
                    <span>Vertraulicher Raum für Leadership-Herausforderungen</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 mt-0.5 flex-shrink-0" />
                    <span>Direkte Unterstützung bei der Anwendung von Insights</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Expert Sessions */}
            <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl p-10 text-white shadow-2xl">
              <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center mb-6">
                <Brain className="w-8 h-8" />
              </div>
              <h3 className="text-3xl font-bold mb-3">Expert-Sessions</h3>
              <p className="text-xl text-purple-100 mb-4">Quartalsweise</p>
              <p className="text-lg leading-relaxed">
                Lerne von globalen Innovatoren und Thought Leaders mit modernsten Frameworks.
              </p>
            </div>

            {/* Alumni Network */}
            <div className="bg-gradient-to-br from-amber-500 to-orange-500 rounded-3xl p-10 text-white shadow-2xl">
              <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center mb-6">
                <Award className="w-8 h-8" />
              </div>
              <h3 className="text-3xl font-bold mb-3">Alumni-Netzwerk</h3>
              <p className="text-xl text-amber-100 mb-4">Lebenslang</p>
              <p className="text-lg leading-relaxed">
                Tritt 200+ Academy Alumni mit permanentem Netzwerkzugang bei.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* DIFFERENTIATION SECTION - Comparison Table */}
      <section className="py-24 bg-white">
        <div className="container max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Was unsere Mastermind Groups anders macht
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Wir haben jedes Element für maximale Wirkung entwickelt
            </p>
          </div>

          {/* Comparison Table */}
          <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gradient-to-r from-slate-900 to-gray-900">
                    <th className="px-8 py-6 text-left text-white font-bold text-lg">Merkmal</th>
                    <th className="px-8 py-6 text-center text-white font-bold text-lg">Generische Programme</th>
                    <th className="px-8 py-6 text-center bg-blue-600 text-white font-bold text-lg">ISA Mastermind</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="px-8 py-6">
                      <div className="font-semibold text-gray-900 mb-1">Wissenschaftliches Gruppen-Matching</div>
                      <div className="text-sm text-gray-600">Mit <span className="font-semibold text-blue-600">Principles You</span> (Ray Dalio) & Adam Grant Forschung. Wir matchen auch Teilnehmer an ähnlichen Punkten ihrer beruflichen Reise basierend auf Best Practices</div>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <X className="w-6 h-6 text-red-500 mx-auto" />
                    </td>
                    <td className="px-8 py-6 text-center bg-blue-50">
                      <CheckCircle2 className="w-6 h-6 text-green-600 mx-auto" />
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="px-8 py-6">
                      <div className="font-semibold text-gray-900 mb-1">Innovations-spezifischer Fokus</div>
                      <div className="text-sm text-gray-600">Dediziert für Innovations-Herausforderungen, nicht generisches Leadership</div>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <X className="w-6 h-6 text-red-500 mx-auto" />
                    </td>
                    <td className="px-8 py-6 text-center bg-blue-50">
                      <CheckCircle2 className="w-6 h-6 text-green-600 mx-auto" />
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="px-8 py-6">
                      <div className="font-semibold text-gray-900 mb-1">Praktiker-geführte Chairs</div>
                      <div className="text-sm text-gray-600">Ehemalige C-Level-Executives & Unternehmer, keine Berater</div>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <div className="text-gray-400 text-sm">Manchmal</div>
                    </td>
                    <td className="px-8 py-6 text-center bg-blue-50">
                      <CheckCircle2 className="w-6 h-6 text-green-600 mx-auto" />
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="px-8 py-6">
                      <div className="font-semibold text-gray-900 mb-1">Individuelles 1:1 Coaching</div>
                      <div className="text-sm text-gray-600">24 Stunden persönliches Coaching inkludiert</div>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <X className="w-6 h-6 text-red-500 mx-auto" />
                    </td>
                    <td className="px-8 py-6 text-center bg-blue-50">
                      <CheckCircle2 className="w-6 h-6 text-green-600 mx-auto" />
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="px-8 py-6">
                      <div className="font-semibold text-gray-900 mb-1">Psychologisches Sicherheitsprotokoll</div>
                      <div className="text-sm text-gray-600">Strukturierte Vertraulichkeits- & Vertrauensbildungsprozesse</div>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <div className="text-gray-400 text-sm">Basis</div>
                    </td>
                    <td className="px-8 py-6 text-center bg-blue-50">
                      <CheckCircle2 className="w-6 h-6 text-green-600 mx-auto" />
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="px-8 py-6">
                      <div className="font-semibold text-gray-900 mb-1">EDUQUA-Zertifizierung</div>
                      <div className="text-sm text-gray-600">Schweizer Qualitätsstandard mit anerkanntem Diplom</div>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <X className="w-6 h-6 text-red-500 mx-auto" />
                    </td>
                    <td className="px-8 py-6 text-center bg-blue-50">
                      <CheckCircle2 className="w-6 h-6 text-green-600 mx-auto" />
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="px-8 py-6">
                      <div className="font-semibold text-gray-900 mb-1">Lebenslanges Alumni-Netzwerk</div>
                      <div className="text-sm text-gray-600">200+ Leader, permanenter Zugang</div>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <div className="text-gray-400 text-sm">Limitiert</div>
                    </td>
                    <td className="px-8 py-6 text-center bg-blue-50">
                      <CheckCircle2 className="w-6 h-6 text-green-600 mx-auto" />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Principles You Callout */}
          <div className="mt-12 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-10 border-2 border-blue-200">
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 rounded-2xl bg-blue-600 flex items-center justify-center flex-shrink-0">
                <Brain className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Unser wissenschaftlicher Matching-Prozess</h3>
                <p className="text-lg text-gray-700 leading-relaxed mb-4">
                  Wir matchen Teilnehmer in ähnlichen Phasen ihrer beruflichen Reise, um gemeinsamen Kontext und relevante Peer-Insights sicherzustellen.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Mit <span className="font-bold text-blue-600">Principles You</span> und Adam Grants Forschung kreieren wir Gruppen mit komplementären Denkstilen und aligned Values.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SPEED FRAMEWORK SECTION */}
      <section className="py-24 bg-gray-50">
        <div className="container max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Das SPEED-Framework
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Alles, was wir in unseren Mastermind-Gruppen tun, basiert auf fünf miteinander verbundenen Prinzipien, die echtes Wachstum fördern.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {/* S - Safe Space */}
            <div className="bg-blue-600 rounded-2xl p-8 text-white flex flex-col items-center text-center shadow-xl">
              <div className="text-6xl font-bold mb-6 opacity-90">S</div>
              <h3 className="text-xl font-bold mb-4">Safe Space</h3>
              <p className="text-blue-100 leading-relaxed text-sm">
                Der Raum, in dem ehrliches Denken stattfindet.
              </p>
            </div>

            {/* P - Peers */}
            <div className="bg-blue-600 rounded-2xl p-8 text-white flex flex-col items-center text-center shadow-xl">
              <div className="text-6xl font-bold mb-6 opacity-90">P</div>
              <h3 className="text-xl font-bold mb-4">Peers</h3>
              <p className="text-blue-100 leading-relaxed text-sm">
                Gleichgesinnte Führungskräfte, die deine Annahmen hinterfragen.
              </p>
            </div>

            {/* E - Experiences */}
            <div className="bg-blue-600 rounded-2xl p-8 text-white flex flex-col items-center text-center shadow-xl">
              <div className="text-6xl font-bold mb-6 opacity-90">E</div>
              <h3 className="text-xl font-bold mb-4">Erfahrungen</h3>
              <p className="text-blue-100 leading-relaxed text-sm">
                Herausfordernde Situationen verbunden mit strukturierter Reflexion.
              </p>
            </div>

            {/* E - Exploring */}
            <div className="bg-blue-600 rounded-2xl p-8 text-white flex flex-col items-center text-center shadow-xl">
              <div className="text-6xl font-bold mb-6 opacity-90">E</div>
              <h3 className="text-xl font-bold mb-4">Entwicklung</h3>
              <p className="text-blue-100 leading-relaxed text-sm">
                Die bewusste Arbeit, eine bessere Führungspersönlichkeit zu werden.
              </p>
            </div>

            {/* D - Dedicated */}
            <div className="col-span-2 md:col-span-1 bg-blue-600 rounded-2xl p-8 text-white flex flex-col items-center text-center shadow-xl">
              <div className="text-6xl font-bold mb-6 opacity-90">D</div>
              <h3 className="text-xl font-bold mb-4">Dedication</h3>
              <p className="text-blue-100 leading-relaxed text-sm">
                Partner, die langfristig zum gemeinsamen Weg verpflichtet sind.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* JOURNEY TIMELINE - Linear Horizontal */}
      <section className="py-24 bg-gray-50 relative">
        {/* Background Image */}
        <div className="absolute inset-0 opacity-5">
          <img
            src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1920&q=80"
            alt="Professional growth"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="container max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Dein Weg von der Bewerbung zum Alumni
            </h2>
          </div>

          {/* Linear Timeline */}
          <div className="relative max-w-6xl mx-auto">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-12 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-indigo-500 via-purple-500 to-amber-500"></div>

            <div className="grid md:grid-cols-4 gap-8 relative">
              {/* Step 1 */}
              <div className="relative text-center">
                <div className="bg-white rounded-2xl p-6 border-2 border-blue-500 shadow-xl mb-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-500 flex items-center justify-center text-white text-xl font-bold mx-auto mb-4">
                    1
                  </div>
                  <div className="text-4xl mb-3">📝</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Bewerben</h3>
                  <p className="text-gray-600 text-sm">
                    Bewerbung einreichen
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="relative text-center">
                <div className="bg-white rounded-2xl p-6 border-2 border-indigo-500 shadow-xl mb-4">
                  <div className="w-12 h-12 rounded-xl bg-indigo-500 flex items-center justify-center text-white text-xl font-bold mx-auto mb-4">
                    2
                  </div>
                  <div className="text-4xl mb-3">👥</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Matching</h3>
                  <p className="text-gray-600 text-sm">
                    Wissenschaftliches Gruppen-Matching
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="relative text-center">
                <div className="bg-white rounded-2xl p-6 border-2 border-purple-500 shadow-xl mb-4">
                  <div className="w-12 h-12 rounded-xl bg-purple-500 flex items-center justify-center text-white text-xl font-bold mx-auto mb-4">
                    3
                  </div>
                  <div className="text-4xl mb-3">🤝</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Transformation</h3>
                  <p className="text-gray-600 text-sm">
                    12-monatige Reise
                  </p>
                </div>
              </div>

              {/* Step 4 */}
              <div className="relative text-center">
                <div className="bg-white rounded-2xl p-6 border-2 border-amber-500 shadow-xl mb-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-500 flex items-center justify-center text-white text-xl font-bold mx-auto mb-4">
                    4
                  </div>
                  <div className="text-4xl mb-3">🎓</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Abschluss</h3>
                  <p className="text-gray-600 text-sm">
                    EDUQUA-Diplom & Alumni
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* WHO THIS IS FOR - Split Layout */}
      <section className="py-24 bg-white">
        <div className="container max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Left - Headline & Benefits */}
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12">
                Was du erleben wirst
              </h2>

              <div className="space-y-6">
                <div className="bg-white rounded-2xl p-6 shadow-lg border-l-4 border-blue-500">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center flex-shrink-0">
                      <Users className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">Ein sicherer, vertraulicher Raum</h3>
                      <p className="text-gray-600">
                        Teile deine echten Herausforderungen ohne Bewertung. Was in deiner Mastermind besprochen wird, bleibt in deiner Mastermind, das schafft Vertrauen und psychologische Sicherheit für ehrliche, verletzliche Gespräche.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-lg border-l-4 border-indigo-500">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center flex-shrink-0">
                      <MessageCircle className="w-6 h-6 text-indigo-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">Sprich offen über Arbeitsherausforderungen</h3>
                      <p className="text-gray-600">
                        Rede offen über den Druck, die Zweifel und die schwierigen Entscheidungen, die mit Leadership kommen, ohne die Politik oder Vortäuschung, die oft in deiner Organisation existiert.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-lg border-l-4 border-purple-500">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">Peer Accountability, die funktioniert</h3>
                      <p className="text-gray-600">
                        Erhalte konstruktive Herausforderungen und Follow-up-Support von Peers, denen dein Erfolg wirklich am Herzen liegt, keine Performance Reviews, sondern echte Accountability von vertrauenswürdigen Gleichgestellten.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-lg border-l-4 border-amber-500">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center flex-shrink-0">
                      <Lightbulb className="w-6 h-6 text-amber-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">Diverse Perspektiven, denen du vertrauen kannst</h3>
                      <p className="text-gray-600">
                        Profitiere von der kollektiven Weisheit von Leadern aus verschiedenen Branchen, Funktionen und Hintergründen, alle sorgfältig gematcht, um deinen Denkstil zu ergänzen und deine blinden Flecken herauszufordern.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Who It's For */}
            <div className="lg:mt-20">
              <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-3xl p-10 text-white shadow-2xl">
                <h3 className="text-3xl font-bold mb-8">Für wen ist das?</h3>
                <p className="text-xl text-blue-100 mb-6">Leader, Gründer und Innovatoren aller Unternehmensgrößen, die:</p>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <CheckCircle2 className="w-6 h-6 mt-1 flex-shrink-0" />
                    <span className="text-lg">Veränderung und Komplexität navigieren</span>
                  </div>
                  <div className="flex items-start gap-4">
                    <CheckCircle2 className="w-6 h-6 mt-1 flex-shrink-0" />
                    <span className="text-lg">Von Ideen zu Umsetzung kommen wollen</span>
                  </div>
                  <div className="flex items-start gap-4">
                    <CheckCircle2 className="w-6 h-6 mt-1 flex-shrink-0" />
                    <span className="text-lg">Accountability, Reflexion und Verbindung suchen</span>
                  </div>
                  <div className="flex items-start gap-4">
                    <CheckCircle2 className="w-6 h-6 mt-1 flex-shrink-0" />
                    <span className="text-lg">Glauben, dass Wachstum gemeinsam geschieht</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHAIRS SECTION - Image Grid */}
      <section className="py-16 bg-gray-50 relative">
        {/* Background Image */}
        <div className="absolute inset-0 opacity-5">
          <img
            src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1920&q=80"
            alt="Leadership"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="container max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Triff deine Guides
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Unsere Chairs sind sorgfältig ausgewählte ehemalige Executives und Unternehmer, motiviert durch Zurückgeben.
            </p>
          </div>

          <div className="space-y-8">
            {/* Carousel - Full Width */}
            <div className="relative h-[500px] flex items-center justify-center overflow-hidden">
              {/* Curved horizon line */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" viewBox="0 0 1200 500" preserveAspectRatio="none">
                <path
                  d="M-200 250 Q 600 350, 1400 250"
                  stroke="rgba(59, 130, 246, 0.3)"
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>

              {/* First image - leftmost */}
              <div className="absolute left-0 w-48 h-48 rounded-3xl overflow-hidden shadow-2xl z-10 transform -rotate-6">
                <img src="/assets/frank.png" alt="Chair" className="w-full h-full object-cover" />
              </div>

              {/* Second image - left-center */}
              <div className="absolute left-32 w-56 h-56 rounded-3xl overflow-hidden shadow-2xl z-20 transform -rotate-3">
                <img src="/assets/costas.png" alt="Chair" className="w-full h-full object-cover" />
              </div>

              {/* Third image - center, largest (featured) */}
              <div className="absolute left-1/2 -translate-x-1/2 w-72 h-72 rounded-3xl overflow-hidden shadow-2xl z-30">
                <img src="/assets/elisabeth.png" alt="Chair" className="w-full h-full object-cover" />
              </div>

              {/* Fourth image - right-center */}
              <div className="absolute right-32 w-56 h-56 rounded-3xl overflow-hidden shadow-2xl z-20 transform rotate-3">
                <img src="/assets/guenther.png" alt="Chair" className="w-full h-full object-cover" />
              </div>

              {/* Fifth image - rightmost */}
              <div className="absolute right-0 w-48 h-48 rounded-3xl overflow-hidden shadow-2xl z-10 transform rotate-6">
                <img src="/assets/uli.png" alt="Chair" className="w-full h-full object-cover" />
              </div>
            </div>

            {/* Content Below */}
            <div className="max-w-4xl mx-auto">
              <div className="bg-white rounded-3xl p-10 border-2 border-gray-200 shadow-xl">
                <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">Expert-Leadership von denen, die da waren</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-gray-700 text-lg">Ehemalige C-Suite-Executives und Aufsichtsräte</span>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-gray-700 text-lg">Erfolgreiche Unternehmer mit Exit-Erfahrung</span>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-gray-700 text-lg">Tiefe Expertise in Innovation und Transformation</span>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-gray-700 text-lg">Motiviert durch Zurückgeben und Impact kreieren</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-24 bg-gray-50">
        <div className="container max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Häufige Fragen
            </h2>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "Wie viel Zeitaufwand ist erforderlich?",
                a: "Mindestens 6 Stunden pro Monat: 4 Stunden für Gruppensessions (typischerweise Halbtags-Format), 2 Stunden für 1:1-Coaching. Plus informelle Hausaufgaben und Reflexion zwischen den Sessions."
              },
              {
                q: "Wie werden Gruppen gematcht?",
                a: "Wir verwenden einen Multi-Faktor-Ansatz, der psychometrisches Assessment (Principles You), Innovations-Mindset-Evaluation, beruflichen Hintergrund und ein persönliches Gespräch mit einem Chair kombiniert. Unser Ziel sind komplementäre Denkstile und aligned Commitment."
              },
              {
                q: "Was, wenn ich an einer Session nicht teilnehmen kann?",
                a: "Teilnahme wird für alle Sessions erwartet – Commitment ist kritisch für Gruppendynamik. In Ausnahmefällen bieten wir Ersatz-Sessions oder Remote-Teilnahme-Optionen."
              },
              {
                q: "Ist das vertraulich?",
                a: "Absolut. Was in Mastermind-Gruppen geteilt wird, bleibt in Mastermind-Gruppen. Das ist ein fundamentales Prinzip, das ehrliche, verletzliche Gespräche ermöglicht."
              },
              {
                q: "In welcher Sprache finden Sessions statt?",
                a: "Wir bieten sowohl englische als auch deutsche Gruppen an, plus bilinguale Optionen je nach Gruppenzusammensetzung und Präferenz."
              },
              {
                q: "Wie unterscheidet sich das von Executive Coaching?",
                a: "Executive Coaching ist 1:1 mit einem Coach. Mastermind-Gruppen fügen die Kraft von Peer-Learning hinzu – du profitierst von multiplen Perspektiven, diversen Erfahrungen und gegenseitiger Accountability. Plus du erhältst 1:1 Coaching zusätzlich zur Gruppenarbeit."
              },
              {
                q: "Was ist der ROI?",
                a: "Mitglieder berichten typischerweise: klarere strategische Ausrichtung, schnellere Entscheidungsfindung, stärkere Leadership-Präsenz, reduzierte Isolation und konkrete Innovations-Outcomes. Der echte Wert ist sowohl tangibel (bessere Entscheidungen, neue Initiativen) als auch intangibel (Vertrauen, Perspektive, Netzwerk)."
              },
              {
                q: "Wann startet die nächste Kohorte?",
                a: "Wir starten zweimal jährlich eine neue Kohorte. Das Startdatum der nächsten Kohorte ist TBA, mit Plätzen limitiert auf 20 Teilnehmer über 3 Gruppen."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white rounded-2xl border-2 border-gray-100 overflow-hidden">
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-8 py-6 flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <span className="text-lg font-semibold text-gray-900 text-left">{faq.q}</span>
                  {openFaq === index ? (
                    <ChevronUp className="w-6 h-6 text-blue-600 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-6 h-6 text-gray-400 flex-shrink-0" />
                  )}
                </button>
                {openFaq === index && (
                  <div className="px-8 pb-6 bg-gray-50">
                    <p className="text-gray-600 leading-relaxed text-lg">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-32 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 text-white relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=1920&q=80"
            alt="Success"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="container max-w-5xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8">
            Bereit, nicht mehr allein zu führen?
          </h2>
          <p className="text-2xl md:text-3xl mb-12 text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Bewerbungen schließen am 31. Mai 2026. Deine Transformation beginnt mit einem Gespräch.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
            <Button
              size="lg"
              className="bg-white text-blue-600 hover:bg-gray-100 px-12 py-8 text-2xl font-bold shadow-2xl transition-all duration-300 group"
              onClick={() => window.open('https://docs.google.com/forms/d/e/1FAIpQLSfOBFVAeOR1LOH8W7gii5E0V8fv_myycPkSLizkTrEN5N_wPA/viewform?usp=dialog', '_blank')}
            >
              Interesse anmelden
              <ArrowRight className="ml-3 w-7 h-7" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-white/10 text-white border-2 border-white/30 hover:bg-white/20 px-12 py-8 text-2xl font-semibold backdrop-blur-sm"
              onClick={() => setIsFormOpen(true)}
            >
              <MessageCircle className="mr-3 w-7 h-7" />
              Mehr Informationen anfordern
            </Button>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-8 text-blue-100 mb-8">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6" />
              <span className="text-lg">Keine Verpflichtung</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6" />
              <span className="text-lg">48-Stunden-Antwort</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6" />
              <span className="text-lg">Laufende Aufnahme</span>
            </div>
          </div>

          <p className="text-lg text-blue-100">
            Oder schreibe uns an <a href="mailto:office@innovators-serendipity.com" className="text-white font-semibold underline hover:text-blue-200 transition-colors">office@innovators-serendipity.com</a> um alle deine Fragen beantwortet zu bekommen.
          </p>
        </div>
      </section>

      {/* CLOSING */}
      <section className="py-24 bg-white">
        <div className="container max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
            Bereit einzutreten?
          </h2>
          <p className="text-2xl text-gray-600 leading-relaxed mb-6">
            Die Plätze sind limitiert – denn Tiefe braucht Raum.
          </p>
          <p className="text-2xl font-semibold text-gray-900 mb-12">
            Committen für ein Jahr. Transformation für immer.
          </p>
          <div className="inline-block px-8 py-4 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-2xl border-2 border-blue-200">
            <p className="text-xl text-gray-900 font-semibold">
              Du wirst eine Community haben, die dich auch lange nach dem Programm herausfordert und unterstützt.
            </p>
          </div>
        </div>
      </section>

      {/* Interest Form Modal */}
      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="sr-only">Interesse anmelden</DialogTitle>
          </DialogHeader>
          <MastermindInterestForm language="de" />
        </DialogContent>
      </Dialog>

      {/* Floating Apply Button */}
      <MastermindFloatingButton language="de" />

      <FooterDE />
    </div>
  );
};

export default MastermindDE;
