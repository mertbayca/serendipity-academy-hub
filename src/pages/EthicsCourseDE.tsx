import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import DiscountBanner from '@/components/DiscountBanner';
import { CheckCircleIcon, LightBulbIcon, Cog6ToothIcon, RocketLaunchIcon, UserGroupIcon, ClockIcon, ChevronDownIcon } from '@heroicons/react/24/solid';

const modules = [
  {
    icon: <LightBulbIcon className="w-8 h-8 text-blue-500 mb-2" />,
    title: "Modul 1: Ethische Grundlagen von Innovation und Führung",
    teaching: [
      "Die kritische Rolle des Geschäfts verstehen",
      "Die Risiken erforschen, die von Ego und Angst angetrieben werden",
      "Wie ethische Prinzipien den Weg für langfristigen Erfolg ebnen",
      "Rahmen für ethische Entscheidungsfindung",
      "Vertrauen durch transparente Führung aufbauen",
      "Die Verbindung zwischen Ethik und nachhaltigem Unternehmenswachstum"
    ],
    practical: [
      "Persönliche Ethik-Bewertungsübung",
      "Workshop zur Bewertung von Innovationsrisiken",
      "Szenarien für ethische Entscheidungsfindung",
      "Gruppendiskussion über ethische Dilemmata",
      "Aktionsplan für die Umsetzung ethischer Praktiken"
    ]
  },
  {
    icon: <Cog6ToothIcon className="w-8 h-8 text-blue-500 mb-2" />,
    title: "Modul 2: Genialität entfalten durch natürliche Ethik und Selbstführung",
    teaching: [
      "Ausrichtung an den Prinzipien der Natur für bahnbrechende Ideen",
      "Verbindung mit zukünftigen Bedürfnissen durch intuitive Innovation",
      "Unser gesamtes Wesen verstehen: physisch, emotional, mental, spirituell",
      "Entwicklung einer resilienten Future Mindset",
      "Selbstbewusstseinstechniken für innovative Führungskräfte",
      "Integration natürlicher Ethik in Geschäftspraktiken"
    ],
    practical: [
      "Image Streaming geführte Übung",
      "Selbstbewertung unserer Präferenzen - physisch, emotional, mental, spirituell",
      "Zukunftsvision Workshop",
      "Naturinspiriertes Innovations-Brainstorming",
      "Persönlicher Führungsentwicklungsplan"
    ]
  },
  {
    icon: <RocketLaunchIcon className="w-8 h-8 text-blue-500 mb-2" />,
    title: "Modul 3: Servant Leadership - Andere für Wirkung befähigen",
    teaching: [
      "Prinzipien der ethischen Führung in modernen Organisationen",
      "Fokus auf Stärkung und Befähigung anderer",
      "Anderen helfen, ihren Lebenszweck zu erreichen",
      "Wie ethische Führung Zusammenarbeit und Innovation fördert",
      "Hochleistungsfähige ethische Teams aufbauen",
      "Wirkung über den Profit hinaus messen"
    ],
    practical: [
      "Ethische Führungsbewertung",
      "Workshop zu Team-Befähigungsstrategien",
      "Ihren Führungseinfluss-Plan erstellen",
      "Peer-Coaching-Übungen",
      "Aktionsschritte zur Entwicklung anderer"
    ]
  }
];

const sessions = [
  {
    id: 1,
    title: 'September Sessions',
    month: 'September 2025',
    dates: [
      { date: '3. September', day: 'Mi' },
      { date: '10. September', day: 'Mi' },
      { date: '17. September', day: 'Mi' }
    ],
    timeslots: ['08:00-09:00 MEZ', '17:00-18:00 MEZ'],
    isPopular: true
  },
  {
    id: 2,
    title: 'November Sessions',
    month: 'November 2025',
    dates: [
      { date: '5. November', day: 'Mi' },
      { date: '12. November', day: 'Mi' },
      { date: '19. November', day: 'Mi' }
    ],
    timeslots: ['08:00-09:00 MEZ', '17:00-18:00 MEZ'],
    isPopular: false
  }
];

const outcomes = [
  { icon: <CheckCircleIcon className="w-6 h-6 text-green-500 mr-2" />, text: "Vertrauen zu Ihrem Wettbewerbsvorteil machen" },
  { icon: <CheckCircleIcon className="w-6 h-6 text-green-500 mr-2" />, text: "Führung mit Kernwerten und langfristiger Vision ausrichten" },
  { icon: <CheckCircleIcon className="w-6 h-6 text-green-500 mr-2" />, text: "Komplexe Dilemmata mit Klarheit und Vertrauen navigieren" },
  { icon: <CheckCircleIcon className="w-6 h-6 text-green-500 mr-2" />, text: "Teams mit Respekt und Zweck führen" },
  { icon: <CheckCircleIcon className="w-6 h-6 text-green-500 mr-2" />, text: "Nachhaltige Innovation fördern" }
];

const heroInfo = [
  { label: "Startdatum", value: "3. September 2025" },
  { label: "Format", value: "Zwei Terminoptionen" }
];

const moduleLinks = [
  "/w#/bookcart?fcourses=module_1_ethical_foundations_of_innovation_and_leadership",
  "/w#/bookcart?fcourses=module_2_unlocking_genius_through_natural_ethics_and_self_leadership",
  "/w#/bookcart?fcourses=module_3_servant_leadership_empowering_others_for_impact"
];

const EthicsCourseDE = () => {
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
          <h1 className="text-5xl md:text-7xl font-black mb-4 text-blue-900 leading-tight tracking-tight">Ethik als <span className="block">Strategie</span></h1>
          <p className="text-2xl md:text-3xl text-blue-700 mb-6 max-w-xl leading-tight font-semibold">Ethik für langfristigen Erfolg zum Leben erwecken</p>

          <div className="mb-6 max-w-xl space-y-3">
            <p className="text-lg md:text-xl text-blue-800 leading-relaxed">Priorisieren Sie als Führungskraft Gewinne auf Kosten Ihrer Werte, Prinzipien oder sogar Ihrer Kunden?</p>
            <p className="text-lg md:text-xl text-blue-800 leading-relaxed">Könnten Ihre Handlungen (wissentlich oder unwissentlich) der Natur und der Umwelt schaden?</p>
            <p className="text-lg md:text-xl text-blue-700 leading-relaxed font-semibold">Dieser Kurs bietet die Chance, neu zu beginnen, eine Wachstumsmentalität anzunehmen und mit Integrität voranzugehen, frei von Schuld und Reputationsrisiko.</p>
          </div>

          <div className="flex flex-wrap gap-4 mb-6">
            {heroInfo.map((item, i) => (
              <span key={i} className="inline-block bg-white/90 border border-blue-200 text-blue-900 text-sm md:text-base rounded-full px-5 py-2 font-semibold shadow-sm">
                <span className="font-bold">{item.label}:</span> <span className="font-bold">{item.value}</span>
              </span>
            ))}
          </div>
          <DiscountBanner
            title="Frühbucher: Spare 25 % auf das Gesamtprogramm"
            description="Melden Sie sich bis zum 30. Mai an und sichern Sie sich 25 % Rabatt auf unsere kommenden Sessions."
            code="EB2026"
            validity="Gültig bis 30. Mai 2026"
            className="mt-2"
          />
        </div>
        <div className="flex-1 flex justify-end items-center">
          <img
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            alt="Ethik und Innovation"
            className="w-full h-auto max-w-2xl object-cover rounded-xl"
          />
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

      {/* Butlerapp Course Table */}
      <div className="container max-w-7xl mx-auto px-6 relative z-10 mt-8">
        <wscourselist
          className="ws-element"
          fcourses="ethics_as_strategy"
          data-ftagsnot="intern"
          data-columns="course,place,price,from,to,info,infolink,remaining,booklink"
          data-fixed-columns="course,place,booklink"
        ></wscourselist>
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
                  <p className="text-base text-gray-700 leading-relaxed"><span className="font-bold">Fachleute und Führungskräfte</span>, die ethische Prinzipien in ihre Innovationsbemühungen integrieren und nachhaltige Wirkung erzielen möchten.</p>
                </div>
                <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm flex flex-col items-center text-center">
                  <ClockIcon className="w-8 h-8 text-blue-400 mb-2" />
                  <h4 className="text-lg font-semibold text-blue-800 mb-2">Format</h4>
                  <p className="text-base text-gray-700 leading-relaxed"><span className="font-bold">Drei 1-Stunden-Module</span>, die jeweils Lehre mit praktischen Übungen kombinieren. <span className="font-bold">Zwei Terminoptionen</span> verfügbar.</p>
                </div>
                <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm flex flex-col items-center text-center">
                  <CheckCircleIcon className="w-8 h-8 text-green-500 mb-2" />
                  <h4 className="text-lg font-semibold text-blue-800 mb-2">Ergebnis</h4>
                  <p className="text-base text-gray-700 leading-relaxed">Gehen Sie mit einem <span className="font-bold">ethischen Framework für Führung</span> und bauen Sie Glaubwürdigkeit bei Stakeholdern auf für langfristigen Erfolg.</p>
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
                              Unterricht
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
                              Praktisch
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

            {/* Outcomes */}
            <div>
              <h2 className="text-3xl font-bold mb-6 text-blue-900">Was Sie mitnehmen werden</h2>
              <ul className="text-gray-700 text-lg space-y-3">
                {outcomes.map((o, i) => (
                  <li key={i} className="flex items-center">{o.icon}<span className="font-bold">{o.text}</span></li>
                ))}
              </ul>
              <div className="mt-8">
                <Button className="bg-blue hover:bg-blue-dark text-white text-lg px-10 py-4 transition-transform duration-200 hover:scale-105 shadow-lg font-bold" onClick={() => window.open('/w#/bookcart?fcourses=ethics_as_strategy', '_blank')}>
                  Jetzt Gesamtprogramm buchen
                </Button>
              </div>
            </div>
          </div>

          {/* Third Column - Course Overview Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden sticky top-24 border border-gray-200">
              {/* Card Image */}
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                alt="Ethics Course"
                className="w-full h-48 object-cover"
              />

              <div className="p-8">
                <h3 className="text-2xl font-bold text-blue-900 mb-6">Kursübersicht</h3>

                {/* Course Details */}
                <div className="space-y-3 mb-8 pb-8 border-b border-gray-200">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 font-medium">Startdatum:</span>
                    <span className="text-blue-900 font-semibold">3. September 2025</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 font-medium">Zeitoptionen:</span>
                    <span className="text-blue-900 font-semibold">2 Termine</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 font-medium">Format:</span>
                    <span className="text-blue-900 font-semibold">Online Live</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 font-medium">Tempo:</span>
                    <span className="text-blue-900 font-semibold">Dozentengeleitet</span>
                  </div>
                </div>

                {/* Topics */}
                <div>
                  <h4 className="text-lg font-bold text-blue-900 mb-4">Themen</h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                      <span className="text-gray-700">Ethische Führung</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                      </svg>
                      <span className="text-gray-700">Innovationsethik</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                      </svg>
                      <span className="text-gray-700">Servant Leadership</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-gray-700">Nachhaltiges Geschäft</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-gray-700">Natürliche Ethik</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      <span className="text-gray-700">Wertebasierte Entscheidungsfindung</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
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
              src="/assets/karin.png"
              alt="Karin Fuchs-Häseli"
              className="rounded-xl w-32 h-32 object-cover border-2 border-blue-100 flex-shrink-0"
            />
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-blue-900 mb-2">Lernen Sie Ihre Dozentin kennen</h3>
              <p className="text-lg font-bold text-blue-700 mb-1">Karin Fuchs-Häseli</p>
              <p className="text-sm text-gray-600 mb-3">Mitgründerin & CEO, SunHeart Switzerland AG</p>
              <p className="text-gray-700 text-base leading-relaxed">
                Karin bringt umfassende Erfahrung in ethischer Unternehmensführung und menschlicher Entwicklung mit. Mit Erfahrung im Bankwesen, HR, Change Management und Unternehmenscoaching hat sie ihre Laufbahn der Förderung nachhaltiger Führung gewidmet. Ihre Arbeit integriert Erkenntnisse aus globalen Kulturen, Philosophien und Naturprinzipien und wendet diese an, um ethische, regenerative Geschäftspraktiken zu schaffen.
              </p>
            </div>
          </div>

          {/* What's Included - Inline */}
          <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
            <h4 className="text-xl font-bold text-blue-900 mb-4">Was ist enthalten</h4>
            <div className="grid md:grid-cols-2 gap-x-8 gap-y-3">
              <div className="flex items-start gap-2">
                <CheckCircleIcon className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                <span className="text-blue-900">3 transformative Sitzungen</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircleIcon className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                <span className="text-blue-900">Praktische ethische Frameworks</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircleIcon className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                <span className="text-blue-900">Führungsentwicklungstools</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircleIcon className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                <span className="text-blue-900">Lebenslanger Zugang zu Materialien</span>
              </div>
            </div>
          </div>
        </div>

        {/* Available Sessions */}
        <div>
          <h3 className="text-2xl font-bold text-center mb-8 text-blue-900">Verfügbare Zeitpläne</h3>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {sessions.map((session) => (
              <div key={session.id} className={`bg-white rounded-xl border-2 p-6 relative ${session.isPopular ? 'border-blue-400' : 'border-gray-300'}`}>
                {session.isPopular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue text-white text-xs font-bold px-4 py-1 rounded-full shadow-lg">
                    Als Nächstes
                  </span>
                )}

                <div className="text-center mb-6">
                  <h4 className="text-xl font-bold text-blue-900 mb-1">{session.title}</h4>
                  <p className="text-sm text-gray-600 mb-3">{session.month}</p>
                </div>

                {/* Session Dates */}
                <div className="space-y-2 mb-4">
                  {session.dates.map((dateInfo, index) => (
                    <div key={index} className="flex items-center gap-3 bg-gray-50 rounded-lg p-3">
                      <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900">{dateInfo.date}</p>
                        <p className="text-xs text-gray-500">{dateInfo.day}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Time Options */}
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">Wählen Sie Ihr Zeitfenster nach der Anmeldung:</p>
                  <div className="flex flex-wrap gap-2">
                    {session.timeslots.map((slot, index) => (
                      <span key={index} className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full font-medium">
                        {slot}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* Final CTA */}
    <section className="py-12 bg-gray-50">
      <div className="container max-w-6xl mx-auto px-6">
        <div className="text-center">
          <Button className="bg-blue hover:bg-blue-dark text-white text-lg px-8 py-6 transition-transform duration-200 hover:scale-105 shadow-lg" onClick={() => window.open('/w#/bookcart?fcourses=ethics_as_strategy', '_blank')}>
            Jetzt Gesamtprogramm buchen
          </Button>
        </div>
      </div>
    </section>

    <Footer />
  </div>
  );
};

export default EthicsCourseDE;
