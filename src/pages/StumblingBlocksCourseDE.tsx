import React, { useState } from 'react';
import InnovationCourseSchedule, { innovationModuleDate, innovationScheduleCopy, innovation2027ScheduleCopy } from '@/components/InnovationCourseSchedule';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import DiscountBanner from '@/components/DiscountBanner';
import { Button } from '@/components/ui/button';
import {
  LightBulbIcon,
  MagnifyingGlassCircleIcon,
  PuzzlePieceIcon,
  ArrowPathIcon,
  CheckCircleIcon,
  UserGroupIcon,
  ClockIcon,
  ChevronDownIcon,
} from '@heroicons/react/24/solid';

const modules = [
  {
    icon: <LightBulbIcon className="w-8 h-8 text-blue-500 mb-2" />,
    title: 'Modul 1: Warum Innovation stecken bleibt',
    teaching: [
      'Ingeborgs Weg durch 20 Jahre Innovation und was sie aus hohen Misserfolgsquoten gelernt hat',
      'Außenperspektive: Warum Innovationsprogramme in Unternehmen ins Stocken geraten',
      'Stolperstein 1: Wir stellen nicht die richtigen Fragen – unklare Problemstellungen führen zu unscharfen Strategien',
      'Stolperstein 2: Wir wissen zu viel – wie Erfahrung, Annahmen und "Das hat noch nie funktioniert" Fortschritt blockieren',
      'Stolperstein 3: Wir können nicht loslassen – warum Zusammenarbeit stärker ist als Insellösungen',
    ],
    practical: [
      'Interaktive Arbeitssession: Testen Sie die Problemstellungen, mit denen Ihr Team arbeitet',
      'Bias-Breaker: Machen Sie "Wir wissen das schon"-Narrative sichtbar und hinterfragen Sie die Annahmen dahinter',
      'Collaboration Mapping: Wo könnten externe Partner Lernen und Umsetzung beschleunigen?',
    ],
  },
  {
    icon: <MagnifyingGlassCircleIcon className="w-8 h-8 text-blue-500 mb-2" />,
    title: 'Modul 2: Risiko, Widerstand und Realität',
    teaching: [
      'Stolperstein 4: Die Raketenstart-Mentalität – warum Weniger, Größer, Besser Innovation verlangsamt',
      'Zusammenhang zwischen hohen Fehlkosten, geringer Risikobereitschaft und verlorenen Speed-to-Market-Rennen',
      'Startup-Instrumente: Hypothesenbasierte Experimente, Rapid Iteration, Kill Gates und Metered Funding',
      'Stolperstein 5: Das Corporate Immunsystem des Kerngeschäfts – wie KPIs und Prozesse Neues abwehren',
      'Praxisbeispiele aus Einkauf, Logistik, Vertrieb und Marketing, die die Immunreaktion zeigen',
    ],
    practical: [
      'Funnel-Review: Analysieren Sie Ihr Verhältnis von Big Bets und Small Bets',
      'Diagnostics Lab: Verfolgen Sie, wo Supportfunktionen Innovation blockieren, und entwickeln Sie Gegenmaßnahmen',
      'Aktionsplanung: Skizzieren Sie ein schlankes Experiment, das interne Hürden umgeht',
    ],
  },
  {
    icon: <PuzzlePieceIcon className="w-8 h-8 text-blue-500 mb-2" />,
    title: 'Modul 3: Innovation zur Stärkung des Kerns machen',
    teaching: [
      'Stolperstein 6: Innovation als Zusatz statt zur Stärkung des Kerngeschäfts',
      'Doblin\'s Ten Types of Innovation nutzen, um über "neue Produkte" hinauszugehen',
      'Stolperstein 7: KPIs des Kerngeschäfts übernehmen und so unbeabsichtigt den Status quo festigen',
      'Erfolgskennzahlen gestalten, die wirklich auf Zukunftsfähigkeit einzahlen',
    ],
    practical: [
      'Ten-Types-Ideation: Plattform-, Geschäftsmodell- und Go-to-Market-Konzepte für Ihren Kontext entwickeln',
      'KPI-Clinic: Kennzahlen definieren, die zur Ambition aus Modul 1 passen',
      'Reflexion: Neue KPIs mit klaren Problemstellungen verknüpfen',
    ],
  },
  {
    icon: <ArrowPathIcon className="w-8 h-8 text-blue-500 mb-2" />,
    title: 'Modul 4: Führungswechsel, die Innovation zum Erfolg führen',
    teaching: [
      'Fünf Mindshifts, die Innovation zum Erfolg führen',
      'Von Entweder-oder zu Sowohl-als-auch bei Zukunftsszenarien',
      'Von Weniger-Größer-Besser zu Mehr-Schneller-Günstiger',
      'Von Stage-Gate-Validierung zu Test & Learn, Rapid Iteration und Early Kill',
      'Von Geschlossen/Wettbewerb zu Offen/Kollaboration',
      'Wrap-up: Sieben entscheidende Fragen, bevor Sie mit Innovation starten',
    ],
    practical: [
      'Mythen-Check: Was wir wirklich von Startups übernehmen sollten',
      'Mindshift-Selbstcheck: Wo steht Ihre Organisation heute?',
      'Commitment-Workshop: Fragen, Kollaborationen und KPIs priorisieren, die Sie vorantreiben wollen',
    ],
  },
];

const heroInfo = [
  { label: 'Nächste Kohorte', value: innovationScheduleCopy.de.dates },
  { label: 'Format', value: 'Vier Live-Sessions à 60 Minuten' },
  { label: 'Zeitfenster', value: innovationScheduleCopy.de.time },
];

const moduleLinks = [
  '/w#/bookcart?fcourses=module_1_stumbling_blocks_inside_established_companies',
  '/w#/bookcart?fcourses=module_2_rocket_launches_immune_systems',
  '/w#/bookcart?fcourses=innovation_that_grows_the_core',
  '/w#/bookcart?fcourses=module_4_mindshifts_next_moves',
];

// Die erste Kohorte ist abgeschlossen. Der Frühbucher-Rabatt bleibt ausgeblendet,
// bis die nächste Kohorte terminiert ist — auf `true` setzen, um ihn wieder anzuzeigen.
const SHOW_EARLY_BIRD = false;


const testimonials = [
  {
    quote:
      'Das Programm war ein echter Realitätscheck. Besonders geschätzt habe ich die Inhalte, die Präsentationen, das Storytelling und die Qualität der Interaktionen über das gesamte Programm hinweg.',
    name: 'Dr. Marijana Mionic Ebersold',
  },
  {
    quote:
      'Eine meiner wichtigsten Erkenntnisse war, aus dem Innovationsprozess herauszutreten und Herausforderungen aus der Perspektive eines Außenstehenden zu betrachten – und dabei trotzdem auf die Erfahrung der Mitarbeitenden zurückzugreifen. Dieser Perspektivwechsel hilft, viele häufige Innovationsfehler zu vermeiden.',
    name: 'Johann Hohenadl',
  },
];

const StumblingBlocksCourseDE = () => {
  const [expandedModule, setExpandedModule] = useState<number | null>(null);

  const toggleModule = (index: number) => {
    setExpandedModule(expandedModule === index ? null : index);
  };

  return (
  <div className="min-h-screen bg-white">
    <Navbar />

    {/* Hero Section */}
    <section className="relative pt-36 pb-20 bg-blue-50 overflow-hidden">
      {/* Network Background */}
      <svg className="absolute inset-0 w-full h-full z-0" style={{opacity: 0.15}}>
        <defs>
          <pattern id="network-pattern" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
            <circle cx="15" cy="25" r="2" fill="#3b82f6" opacity="0.5"/>
            <circle cx="55" cy="15" r="2" fill="#3b82f6" opacity="0.5"/>
            <circle cx="95" cy="35" r="2" fill="#3b82f6" opacity="0.5"/>
            <circle cx="25" cy="65" r="2" fill="#3b82f6" opacity="0.5"/>
            <circle cx="75" cy="55" r="2" fill="#3b82f6" opacity="0.5"/>
            <circle cx="105" cy="75" r="2" fill="#3b82f6" opacity="0.5"/>
            <circle cx="45" cy="95" r="2" fill="#3b82f6" opacity="0.5"/>
            <circle cx="85" cy="105" r="2" fill="#3b82f6" opacity="0.5"/>
            <circle cx="10" cy="90" r="2" fill="#3b82f6" opacity="0.5"/>

            <line x1="15" y1="25" x2="55" y2="15" stroke="#3b82f6" strokeWidth="0.5" opacity="0.4"/>
            <line x1="55" y1="15" x2="95" y2="35" stroke="#3b82f6" strokeWidth="0.5" opacity="0.4"/>
            <line x1="15" y1="25" x2="25" y2="65" stroke="#3b82f6" strokeWidth="0.5" opacity="0.4"/>
            <line x1="95" y1="35" x2="75" y2="55" stroke="#3b82f6" strokeWidth="0.5" opacity="0.4"/>
            <line x1="75" y1="55" x2="105" y2="75" stroke="#3b82f6" strokeWidth="0.5" opacity="0.4"/>
            <line x1="25" y1="65" x2="45" y2="95" stroke="#3b82f6" strokeWidth="0.5" opacity="0.4"/>
            <line x1="45" y1="95" x2="85" y2="105" stroke="#3b82f6" strokeWidth="0.5" opacity="0.4"/>
            <line x1="25" y1="65" x2="10" y2="90" stroke="#3b82f6" strokeWidth="0.5" opacity="0.4"/>
            <line x1="75" y1="55" x2="45" y2="95" stroke="#3b82f6" strokeWidth="0.5" opacity="0.4"/>
            <line x1="105" y1="75" x2="85" y2="105" stroke="#3b82f6" strokeWidth="0.5" opacity="0.4"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#network-pattern)"/>
      </svg>

      <div className="container max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12 relative z-10">
        <div className="flex-1 flex flex-col items-start justify-center pr-0 md:pr-12">
          <h1 className="text-5xl md:text-7xl font-black mb-4 text-blue-900 leading-tight tracking-tight">Innovationsmomentum <span className="block">erzeugen</span></h1>
          <p className="text-2xl md:text-3xl text-blue-700 mb-6 max-w-xl leading-tight font-semibold">Ein Live-Programm zur Entblockierung von Innovation in etablierten Organisationen</p>

          <div className="mb-6 max-w-xl space-y-3">
            <p className="text-lg md:text-xl text-blue-800 leading-relaxed">Die meisten Innovationsbemühungen scheitern nicht an fehlenden Ideen, sondern daran, dass Organisationen schützen, was bereits funktioniert.</p>
            <p className="text-lg md:text-xl text-blue-800 leading-relaxed">Dieses Programm hilft Führungskräften, wiederkehrende Barrieren zu identifizieren und Maßnahmen zu ergreifen, die Initiativen tatsächlich voranbringen.</p>
            <p className="text-lg md:text-xl text-blue-700 leading-relaxed font-semibold">Fokus liegt auf der Beseitigung praktischer Barrieren, die Innovation in etablierten Organisationen verlangsamen.</p>
          </div>

          <div className="flex flex-wrap gap-4 mb-6">
            {heroInfo.map((item, i) => (
              <span key={i} className="inline-block bg-white/90 border border-blue-200 text-blue-900 text-sm md:text-base rounded-full px-5 py-2 font-semibold shadow-sm">
                <span className="font-bold">{item.label}:</span> <span className="font-bold">{item.value}</span>
              </span>
            ))}
          </div>
          <p className="max-w-xl text-blue-900 font-medium">{innovationScheduleCopy.de.includes}</p>
          <div className="mt-4 max-w-xl rounded-xl border border-blue-200 bg-white/90 p-4 text-blue-900">
            <p className="font-bold">Auch 2027: {innovation2027ScheduleCopy.de.dates}</p>
            <p className="mt-1 text-sm">{innovation2027ScheduleCopy.de.time}</p>
            <Button
              className="mt-3 bg-blue hover:bg-blue-dark text-white text-sm px-6 py-2 font-semibold"
              onClick={() => window.open('https://innovators-serendipity-academy.thrivecart.com/creating-innovation-momentum-jan-2027/', '_blank')}
            >
              Januar 2027 buchen · €670
            </Button>
          </div>
        </div>
        <div className="flex-1 flex justify-end items-center">
          <div className="relative w-full max-w-2xl group">
            <img
              src="/assets/ingeborg.png"
              alt="Ingeborg Gasser-Kriss"
              className="w-full h-auto object-cover rounded-xl"
            />
            {/* Credentials Badge */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-blue-900/95 via-blue-900/90 to-transparent rounded-b-xl p-6 transition-all duration-300 group-hover:from-blue-900/98 group-hover:via-blue-900/95">
              <div className="text-white">
                <h3 className="text-xl md:text-2xl font-bold mb-1">Ingeborg Gasser-Kriss</h3>
                <p className="text-sm md:text-base font-semibold text-blue-100 mb-2">Senior Innovation Advisor, Agent21</p>
                <p className="text-xs md:text-sm text-blue-200 opacity-90 group-hover:opacity-100 transition-opacity">Ehemalige Global VP Innovation bei Mondelez | 20 Jahre Innovationsführung</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* White Frosting Effect from Bottom */}
      <div
        className="absolute bottom-0 left-0 right-0 h-96 z-[5] pointer-events-none"
        style={{
          background: 'linear-gradient(to top, rgba(255, 255, 255, 0.85) 0%, rgba(255, 255, 255, 0.5) 50%, transparent 100%)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)'
        }}
      ></div>
    </section>

    {/* Why Innovation Slows Down Section */}
    <section className="py-16 bg-gradient-to-br from-gray-50 via-blue-50/30 to-gray-50 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full filter blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-200 rounded-full filter blur-3xl opacity-20 translate-y-1/2 -translate-x-1/2"></div>

      <div className="container max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-stretch">
          {/* Left Column - The Problem */}
          <div className="flex flex-col space-y-6">
            <div>
              <h2 className="text-4xl font-bold text-blue-900 mb-4 leading-tight">Warum Innovation in erfolgreichen Organisationen verlangsamt</h2>
              <p className="text-lg text-gray-700 leading-relaxed">Viele Organisationen investieren stark in Innovation und haben dennoch Schwierigkeiten, Ergebnisse zu sehen.</p>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 flex-1 flex flex-col">
              <p className="text-lg font-bold text-blue-900 mb-6">Häufige Situationen umfassen:</p>
              <div className="space-y-4">
                <div className="flex gap-4 items-start group">
                  <div className="flex-shrink-0 w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center group-hover:bg-red-200 transition-colors">
                    <span className="text-red-600 font-bold text-sm">1</span>
                  </div>
                  <p className="text-gray-700 text-base leading-relaxed pt-1">Initiativen, die im Pilotmodus stecken bleiben</p>
                </div>
                <div className="flex gap-4 items-start group">
                  <div className="flex-shrink-0 w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center group-hover:bg-red-200 transition-colors">
                    <span className="text-red-600 font-bold text-sm">2</span>
                  </div>
                  <p className="text-gray-700 text-base leading-relaxed pt-1">Unklare oder verzögerte Entscheidungen</p>
                </div>
                <div className="flex gap-4 items-start group">
                  <div className="flex-shrink-0 w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center group-hover:bg-red-200 transition-colors">
                    <span className="text-red-600 font-bold text-sm">3</span>
                  </div>
                  <p className="text-gray-700 text-base leading-relaxed pt-1">KPIs, die kurzfristige Leistung statt zukünftiges Wachstum belohnen</p>
                </div>
                <div className="flex gap-4 items-start group">
                  <div className="flex-shrink-0 w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center group-hover:bg-red-200 transition-colors">
                    <span className="text-red-600 font-bold text-sm">4</span>
                  </div>
                  <p className="text-gray-700 text-base leading-relaxed pt-1">Interne Prozesse, die neue Ideen unbeabsichtigt blockieren</p>
                </div>
                <div className="flex gap-4 items-start group">
                  <div className="flex-shrink-0 w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center group-hover:bg-red-200 transition-colors">
                    <span className="text-red-600 font-bold text-sm">5</span>
                  </div>
                  <p className="text-gray-700 text-base leading-relaxed pt-1">Teams, die sich auf Erfahrungen verlassen, die nicht mehr zu heutigen Herausforderungen passen</p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-200">
                <p className="text-gray-700 text-base leading-relaxed mb-3"><span className="font-bold text-blue-900">Dies sind keine Führungsfehler.</span> Es sind vorhersehbare Barrieren, die auftreten, wenn Organisationen wachsen.</p>
                <p className="text-blue-900 text-base font-bold leading-relaxed">Dieses Programm hilft Führungskräften, diese Barrieren zu erkennen und anzugehen, ohne das Kerngeschäft zu schwächen.</p>
              </div>
            </div>
          </div>

          {/* Right Column - The Solution */}
          <div className="flex flex-col space-y-6">
            <div>
              <h2 className="text-4xl font-bold text-blue-900 mb-4 leading-tight">Was dieses Programm Führungskräften ermöglicht</h2>
              <p className="text-lg text-gray-700 leading-relaxed">Stolpersteine in der Innovation gibt Führungskräften ein klares Framework, um Barrieren zu identifizieren und zu beseitigen, die Innovation in etablierten Organisationen verlangsamen.</p>
            </div>

            <div className="bg-gradient-to-br from-blue-900 to-blue-800 rounded-2xl shadow-xl p-8 border border-blue-700 flex-1 flex flex-col">
              <p className="text-lg font-bold text-white mb-6">In vier Live-Sessions lernen Teilnehmer, wie sie</p>
              <div className="space-y-4">
                <div className="flex gap-4 items-start group">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-700 rounded-lg flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                    <span className="text-white font-bold text-sm">✓</span>
                  </div>
                  <p className="text-blue-100 text-base leading-relaxed pt-1">Die sieben häufigsten organisatorischen Stolpersteine identifizieren</p>
                </div>
                <div className="flex gap-4 items-start group">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-700 rounded-lg flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                    <span className="text-white font-bold text-sm">✓</span>
                  </div>
                  <p className="text-blue-100 text-base leading-relaxed pt-1">Problemdefinitionen schärfen, um bessere strategische Entscheidungen zu unterstützen</p>
                </div>
                <div className="flex gap-4 items-start group">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-700 rounded-lg flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                    <span className="text-white font-bold text-sm">✓</span>
                  </div>
                  <p className="text-blue-100 text-base leading-relaxed pt-1">Große Innovationsinitiativen mit kleineren Experimenten ausbalancieren</p>
                </div>
                <div className="flex gap-4 items-start group">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-700 rounded-lg flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                    <span className="text-white font-bold text-sm">✓</span>
                  </div>
                  <p className="text-blue-100 text-base leading-relaxed pt-1">Internen Widerstand gegen Veränderungen erkennen und managen</p>
                </div>
                <div className="flex gap-4 items-start group">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-700 rounded-lg flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                    <span className="text-white font-bold text-sm">✓</span>
                  </div>
                  <p className="text-blue-100 text-base leading-relaxed pt-1">KPIs gestalten, die langfristige Innovationsziele unterstützen</p>
                </div>
                <div className="flex gap-4 items-start group">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-700 rounded-lg flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                    <span className="text-white font-bold text-sm">✓</span>
                  </div>
                  <p className="text-blue-100 text-base leading-relaxed pt-1">Gemeinsame Ausrichtung über Führung und Teams hinweg schaffen</p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-blue-700">
                <p className="text-blue-100 text-base leading-relaxed mb-3">Jede Session kombiniert reale Erfahrungen, bewährte Frameworks und angeleitete Arbeitssessions, die direkt an aktuelle Initiativen anknüpfen.</p>
                <p className="text-white text-base font-bold leading-relaxed">Das Ergebnis sind klarere Entscheidungen, stärkere Ausrichtung und stetiger Innovationsfortschrift.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Early Bird Discount Banner & Course Table */}
    <section className="py-12 bg-white">
      <div className="container max-w-7xl mx-auto px-6">
        {SHOW_EARLY_BIRD && (
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <DiscountBanner
                title="Frühbucher: Spare 25 % auf das Gesamtprogramm"
                description="Melden Sie sich bis zum 30. Juni an und sichern Sie sich 25 % Rabatt auf unsere kommenden Sessions."
                code="EB2026"
                validity="Gültig bis 30. Juni 2026"
                className="mt-2"
              />
            </div>
            <div></div>
          </div>
        )}

        {/* Butlerapp booking table, then the schedule */}
        <div>
          <wscourselist
            className="ws-element"
            fcourses="stumbling_blocks_in_innovation"
            data-ftagsnot="intern"
            data-columns="course,place,price,from,to,info,infolink,remaining,booklink"
            data-fixed-columns="course,place,booklink"
          ></wscourselist>
        </div>
        <div className="mt-10">
          <h3 className="text-2xl font-bold text-center mb-6 text-blue-900">Kommende Sessions</h3>
          <InnovationCourseSchedule language="de" />
        </div>
      </div>
    </section>

    {/* Combined Section with 3 Columns */}
    <section className="py-16 bg-gray-50">
      <div className="container max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* First 2 Columns - Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Key Details */}
            <div>
              <h2 className="text-3xl font-bold mb-8 text-blue-900">Kursdetails</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm flex flex-col items-center text-center">
                  <UserGroupIcon className="w-8 h-8 text-blue-400 mb-2" />
                  <h4 className="text-lg font-semibold text-blue-800 mb-2">Für wen ist dieser Kurs?</h4>
                  <p className="text-base text-gray-700 leading-relaxed"><span className="font-bold">Leiter*innen für Innovation, Strategie und Transformation</span>, die ihr Momentum zurückgewinnen und ihr Portfolio zukunftssicher machen wollen.</p>
                </div>
                <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm flex flex-col items-center text-center">
                  <ClockIcon className="w-8 h-8 text-blue-400 mb-2" />
                  <h4 className="text-lg font-semibold text-blue-800 mb-2">Format</h4>
                  <p className="text-base text-gray-700 leading-relaxed"><span className="font-bold">Vier Module à 60 Minuten</span>, mit Geschichten, Frameworks und interaktiven Arbeitssessions.</p>
                </div>
                <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm flex flex-col items-center text-center">
                  <CheckCircleIcon className="w-8 h-8 text-green-500 mb-2" />
                  <h4 className="text-lg font-semibold text-blue-800 mb-2">Ergebnis</h4>
                  <p className="text-base text-gray-700 leading-relaxed">Sie erhalten <span className="font-bold">ein Playbook mit Mindshifts, Tools und KPIs</span>, das Innovation in komplexen Organisationen lebendig hält.</p>
                </div>
              </div>
            </div>

            {/* Course Modules */}
            <div>
              <h2 className="text-3xl font-bold mb-8 text-blue-900">Kursmodule</h2>
              <div className="space-y-4">
                {modules.map((mod, i) => (
                  <div key={i} className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300">
                    {/* Module Header - Clickable Capsule */}
                    <button
                      onClick={() => toggleModule(i)}
                      className="w-full flex items-center justify-between p-6 hover:bg-gray-50 transition-colors duration-200"
                    >
                      <div className="flex items-center gap-4 flex-1">
                        <div className="flex-shrink-0">
                          {mod.icon}
                        </div>
                        <div className="text-left">
                          <div className="text-sm font-bold text-blue-500 mb-1">MODUL {i + 1}</div>
                          <h3 className="text-xl font-bold text-blue-900 leading-tight">{mod.title.replace(/^Modul \d+:\s*/, '')}</h3>
                        </div>
                      </div>
                      <ChevronDownIcon
                        className={`w-6 h-6 text-blue-500 transition-transform duration-300 flex-shrink-0 ${expandedModule === i ? 'rotate-180' : ''}`}
                      />
                    </button>

                    {/* Expandable Content */}
                    <div
                      className={`overflow-hidden transition-all duration-300 ease-in-out ${
                        expandedModule === i ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'
                      }`}
                    >
                      <div className="px-6 pb-6 pt-2 border-t border-gray-100">
                        <div className="grid md:grid-cols-2 gap-6 mb-6">
                          <div>
                            <h4 className="text-base font-bold text-blue-700 mb-3 flex items-center">
                              <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                              Theorie (30 min)
                            </h4>
                            <ul className="space-y-2 text-gray-700 text-sm leading-relaxed">
                              {mod.teaching.map((t, j) => (
                                <li key={j} className="flex items-start">
                                  <span className="text-blue-400 mr-2 flex-shrink-0 mt-1">•</span>
                                  <span>{t}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <h4 className="text-base font-bold text-blue-700 mb-3 flex items-center">
                              <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                              Praxis (30 min)
                            </h4>
                            <ul className="space-y-2 text-gray-700 text-sm leading-relaxed">
                              {mod.practical.map((p, j) => (
                                <li key={j} className="flex items-start">
                                  <span className="text-green-400 mr-2 flex-shrink-0 mt-1">•</span>
                                  <span>{p}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <p className="mb-3 text-sm font-semibold text-blue-900">{innovationModuleDate(i, 'de')}</p>
                        <p className="mb-3 text-sm font-semibold text-blue-900">{innovationModuleDate(i, 'de', 2027)}</p>
                        <Button
                          className="bg-blue hover:bg-blue-dark text-white text-sm px-8 py-3 font-semibold transition-transform duration-200 hover:scale-105 shadow-sm"
                          onClick={() => window.open(moduleLinks[i], '_blank')}
                        >
                          Modul {i + 1} buchen
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* How This Program Is Different */}
            <div>
              <h2 className="text-3xl font-bold mb-6 text-blue-900">Wie sich dieses Programm unterscheidet</h2>
              <ul className="text-gray-700 text-lg space-y-3">
                <li className="flex items-start">
                  <CheckCircleIcon className="w-6 h-6 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="font-bold">Dieses Programm ist speziell für etablierte Organisationen, kleine und mittelständische Unternehmen konzipiert.</span>
                </li>
                <li className="flex items-start">
                  <CheckCircleIcon className="w-6 h-6 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="font-bold">Es erkennt an, dass Innovation neben bestehenden Strukturen, Leistungserwartungen und Risikomanagementsystemen operieren muss.</span>
                </li>
                <li className="flex items-start">
                  <CheckCircleIcon className="w-6 h-6 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="font-bold">Der Fokus liegt nicht darauf, mehr Ideen zu generieren, sondern Entscheidungsqualität, Ausrichtung und Umsetzung zu verbessern.</span>
                </li>
                <li className="flex items-start">
                  <CheckCircleIcon className="w-6 h-6 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="font-bold">Teilnehmer arbeiten an echten Herausforderungen aus ihren eigenen Organisationen, nicht an simulierten Fällen.</span>
                </li>
              </ul>
              <div className="mt-8">
                <Button className="bg-blue hover:bg-blue-dark text-white text-lg px-10 py-4 transition-transform duration-200 hover:scale-105 shadow-lg font-bold" onClick={() => window.open('/w#/bookcart?fcourses=stumbling_blocks_in_innovation', '_blank')}>
                  Gesamtprogramm jetzt buchen
                </Button>
              </div>
            </div>
          </div>

          {/* Third Column - Course Overview Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden sticky top-24 border border-gray-200">
              {/* Card Image */}
              <img
                src="/assets/stumbling-blocks-course.jpg"
                alt="Stolpersteine Kurs"
                className="w-full h-48 object-cover"
              />

              <div className="p-8">
                <h3 className="text-2xl font-bold text-blue-900 mb-6">Kursübersicht</h3>

                {/* Course Details */}
                <div className="space-y-3 mb-8 pb-8 border-b border-gray-200">
                  <div className="flex flex-wrap justify-between items-start gap-x-3 gap-y-1">
                    <span className="text-gray-600 font-medium">Nächste Kohorte:</span>
                    <span className="text-blue-900 font-semibold break-words">{innovationScheduleCopy.de.dates}</span>
                  </div>
                  <div className="flex flex-wrap justify-between items-start gap-x-3 gap-y-1">
                    <span className="text-gray-600 font-medium">Sessions:</span>
                    <span className="text-blue-900 font-semibold break-words">4 × 60 min</span>
                  </div>
                  <div className="flex flex-wrap justify-between items-start gap-x-3 gap-y-1">
                    <span className="text-gray-600 font-medium">Format:</span>
                    <span className="text-blue-900 font-semibold break-words">Online Live</span>
                  </div>
                  <div className="flex flex-wrap justify-between items-start gap-x-3 gap-y-1">
                    <span className="text-gray-600 font-medium">Zeit:</span>
                    <span className="text-blue-900 font-semibold break-words">{innovationScheduleCopy.de.time}</span>
                  </div>
                </div>

                {/* Topics */}
                <div>
                  <h4 className="text-lg font-bold text-blue-900 mb-4">Themen</h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                      </svg>
                      <span className="text-gray-700">Problemdefinition</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      <span className="text-gray-700">Innovationsgeschwindigkeit</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                      </svg>
                      <span className="text-gray-700">Kollaborationsmodelle</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                      <span className="text-gray-700">Corporate Immunsystem</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-gray-700">Zukunftssichere KPIs</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                      </svg>
                      <span className="text-gray-700">Innovations-Mindshifts</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Testimonials */}
    <section className="py-16 bg-blue-50">
      <div className="container max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">Das sagen Teilnehmer</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">Feedback von Fachleuten, die das Programm abgeschlossen haben.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="relative bg-white rounded-2xl p-8 border border-blue-100 shadow-sm flex flex-col">
              <div className="text-6xl leading-none text-blue-300 font-serif mb-2" aria-hidden="true">&ldquo;</div>
              <blockquote className="text-lg text-gray-800 leading-relaxed flex-1 mb-6">{t.quote}</blockquote>
              <div className="pt-4 border-t border-blue-100">
                <p className="font-bold text-blue-900">{t.name}</p>
                <p className="text-sm text-gray-500">Programmteilnehmer</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Instructor & Course Info */}
    <section className="py-16 bg-white">
      <div className="container max-w-6xl mx-auto px-6">
        {/* Instructor Section */}
        <div className="mb-12 pb-12 border-b border-gray-200">
          <div className="flex flex-col md:flex-row items-start gap-6 mb-8">
            <img
              src="/assets/ingeborg2.png"
              alt="Ingeborg Gasser-Kriss"
              className="rounded-xl w-32 h-32 object-cover border-2 border-blue-100 flex-shrink-0"
            />
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-blue-900 mb-2">Geleitet von Ingeborg Gasser-Kriss</h3>
              <p className="text-lg font-bold text-blue-700 mb-1">Senior Innovation Advisor, Agent21</p>
              <p className="text-sm text-gray-600 mb-3">Ehemalige Global VP Innovation, Mondelez International</p>
              <p className="text-gray-700 text-base leading-relaxed">
                Ingeborg bringt 20 Jahre Marketing- und Innovationsexpertise aus globalen Konsumgüterunternehmen mit. Als Initiatorin des SnackFutures-Inkubators bei Mondelez und aktuelle Beirätin in Unternehmen sowie Startups der Bereiche Food, FoodTech und Foodservice hat sie aus erster Hand erlebt, was Innovation blockiert und was sie gedeihen lässt. Sie ist Direktorin des Founder Institute Schweiz und Mentorin führender Acceleratoren.
              </p>
            </div>
          </div>

          {/* What participants receive - Inline */}
          <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
            <h4 className="text-xl font-bold text-blue-900 mb-4">Was Teilnehmer erhalten</h4>
            <div className="grid md:grid-cols-2 gap-x-8 gap-y-3">
              <div className="flex items-start gap-2">
                <CheckCircleIcon className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                <span className="text-blue-900">Vier interaktive Live-Sessions</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircleIcon className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                <span className="text-blue-900">Praktische Tools und Vorlagen zur sofortigen Verwendung</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircleIcon className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                <span className="text-blue-900">Austausch mit anderen Senior-Führungskräften</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircleIcon className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                <span className="text-blue-900">Sitzungsaufzeichnungen und Unterstützungsmaterialien</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Final CTA */}
    <section className="py-12 bg-gray-50">
      <div className="container max-w-6xl mx-auto px-6">
        <div className="text-center">
          <Button className="bg-blue hover:bg-blue-dark text-white text-lg px-8 py-6 transition-transform duration-200 hover:scale-105 shadow-lg" onClick={() => window.open('/w#/bookcart?fcourses=stumbling_blocks_in_innovation', '_blank')}>
            Gesamtprogramm jetzt buchen
          </Button>
        </div>
      </div>
    </section>

    <Footer />
  </div>
  );
};

export default StumblingBlocksCourseDE;
