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
    title: 'Module 1: Why Innovation Gets Stuck',
    teaching: [
      'Ingeborg\'s journey through 20+ years of innovation and what she learned from high failure rates',
      'Outside-in observations on how innovation programs inside enterprises stall',
      'Stumbling block 1: We are not asking the right questions — weak problem statements cause fuzzy strategies',
      'Stumbling block 2: We know too much — how expertise, assumptions, and "that never worked" stories block progress',
      "Stumbling block 3: We can't let go — why collaboration beats going it alone",
    ],
    practical: [
      'Interactive working session: stress-test the problem statements you are using today',
      'Bias breaker: surface "we already know" narratives and reframe the underlying assumptions',
      'Collaboration mapping: identify where outside partners could accelerate learning and delivery',
    ],
  },
  {
    icon: <MagnifyingGlassCircleIcon className="w-8 h-8 text-blue-500 mb-2" />,
    title: 'Module 2: Risk, Resistance and Reality',
    teaching: [
      'Stumbling block 4: The rocket-launch mindset - why fewer, bigger, better innovations slow you down',
      'Linking high cost of failure to low risk appetite, slower validation, and losing the race to market',
      'Startup-inspired toolset: hypothesis-led experiments, rapid iteration, kill gates, and metered funding',
      'Stumbling block 5: The corporate immune system - how core KPIs and processes reject anything different',
      'Real-life examples from procurement, logistics, sales, and marketing that illustrate the immune response',
    ],
    practical: [
      'Innovation funnel review: assess your mix of big bets and small bets',
      'Diagnostics lab: trace where support functions block innovation and design countermeasures',
      'Action planning: outline one lightweight experiment that bypasses internal roadblocks',
    ],
  },
  {
    icon: <PuzzlePieceIcon className="w-8 h-8 text-blue-500 mb-2" />,
    title: 'Module 3: Making Innovation Strengthen the Core',
    teaching: [
      'Stumbling block 6: Treating innovation as an add-on instead of strengthening the core business',
      'Using Doblin\'s Ten Types of Innovation to expand beyond "new products"',
      'Stumbling block 7: Borrowing KPIs from the core business and accidentally reinforcing the status quo',
      'Designing measures of success that reflect future-proof goals',
    ],
    practical: [
      'Ten Types ideation: generate platform, business model, and route-to-market concepts for your context',
      'KPI clinic: define metrics that align with the ambition you set in Module 1',
      'Reflection: connect refreshed KPIs back to sharp problem statements',
    ],
  },
  {
    icon: <ArrowPathIcon className="w-8 h-8 text-blue-500 mb-2" />,
    title: 'Module 4: Leadership Shifts That Make Innovation Stick',
    teaching: [
      'Five mindshifts that enable innovation to succeed',
      'From either-or to both/and thinking about future scenarios',
      'From fewer, bigger, better to more, faster, cheaper experiments',
      'From stage-gate validation to test-and-learn, rapid iteration, and early kill decisions',
      'From closed and competitive to open and collaborative models',
      'Wrap-up: the seven essential questions to ask before you start innovating',
    ],
    practical: [
      'Quick myth-busting: what to actually borrow from startups',
      'Mindshift self-assessment: where does your organisation sit today?',
      'Commitment workshop: prioritise the questions, collaborations, and KPIs you will take forward',
    ],
  },
];

const heroInfo = [
  { label: 'Next Cohort', value: innovationScheduleCopy.en.dates },
  { label: 'Format', value: 'Four 60-minute live sessions' },
  { label: 'Timeslot', value: innovationScheduleCopy.en.time },
];

const moduleLinks = [
  '/w#/bookcart?fcourses=module_1_stumbling_blocks_inside_established_companies',
  '/w#/bookcart?fcourses=module_2_rocket_launches_immune_systems',
  '/w#/bookcart?fcourses=innovation_that_grows_the_core',
  '/w#/bookcart?fcourses=module_4_mindshifts_next_moves',
];

// The first cohort has completed. Early Bird promo is hidden until the next
// cohort is scheduled — flip this to `true` to show it again.
const SHOW_EARLY_BIRD = false;


const testimonials = [
  {
    quote:
      'The program was a real reality check. I especially appreciated the content, presentations, storytelling, and the quality of the interactions throughout.',
    name: 'Dr. Marijana Mionic Ebersold',
  },
  {
    quote:
      "One of my biggest takeaways was learning how to step outside the innovation process and view challenges from an outsider's perspective while still drawing on the experience of employees. That shift in thinking can help avoid many common innovation mistakes.",
    name: 'Johann Hohenadl',
  },
];

const StumblingBlocksCourse = () => {
  const [expandedModule, setExpandedModule] = useState<number | null>(null);

  const toggleModule = (index: number) => {
    setExpandedModule(expandedModule === index ? null : index);
  };

  return (
  <div className="min-h-screen bg-white">
    {/* Structured Data for AI Crawlers */}
    <script type="application/ld+json">
      {JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Course",
        "name": "Creating Innovation Momentum",
        "description": "A live program to unblock innovation inside established organisations. Most innovation efforts stall not because of ideas, but because organisations protect what already works. This program helps leaders identify recurring barriers and take action that actually moves initiatives forward.",
        "provider": {
          "@type": "Organization",
          "name": "Innovators Serendipity Academy",
          "url": "https://www.innovators-serendipity.com",
          "logo": "https://www.innovators-serendipity.com/assets/logo.png"
        },
        "instructor": {
          "@type": "Person",
          "name": "Ingeborg Gasser-Kriss",
          "jobTitle": "Senior Innovation Advisor, Agent21 | Former Global VP Innovation, Mondelez International",
          "description": "Ingeborg brings 20+ years of marketing and innovation leadership experience across global consumer goods companies."
        },
        "educationalLevel": "Intermediate to Advanced",
        "courseMode": "Online",
        "numberOfLessons": 4,
        "timeRequired": "PT4H",
        "teaches": [
          "Problem Definition",
          "Innovation Velocity",
          "Collaboration Models",
          "Corporate Immune System",
          "Future-proof KPIs",
          "Innovation Mindshifts"
        ],
        "audience": {
          "@type": "Audience",
          "audienceType": "Innovation, strategy, and transformation leaders who need to unblock momentum and future-proof their portfolios"
        },
        "offers": {
          "@type": "Offer",
          "category": "Innovation Strategy",
          "availability": "https://schema.org/InStock"
        }
      })}
    </script>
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
          <h1 className="text-5xl md:text-7xl font-black mb-4 text-blue-900 leading-tight tracking-tight">Creating Innovation <span className="block">Momentum</span></h1>
          <p className="text-2xl md:text-3xl text-blue-700 mb-6 max-w-xl leading-tight font-semibold">A live program to unblock innovation inside established organisations</p>

          <div className="mb-6 max-w-xl space-y-3">
            <p className="text-lg md:text-xl text-blue-800 leading-relaxed">Most innovation efforts stall not because of ideas, but because organisations protect what already works.</p>
            <p className="text-lg md:text-xl text-blue-800 leading-relaxed">This program helps leaders identify recurring barriers and take action that actually moves initiatives forward.</p>
            <p className="text-lg md:text-xl text-blue-700 leading-relaxed font-semibold">Focus is on removing practical barriers that slow innovation inside established organisations.</p>
          </div>

          <div className="flex flex-wrap gap-4 mb-6">
            {heroInfo.map((item, i) => (
              <span key={i} className="inline-block bg-white/90 border border-blue-200 text-blue-900 text-sm md:text-base rounded-full px-5 py-2 font-semibold shadow-sm">
                <span className="font-bold">{item.label}:</span> <span className="font-bold">{item.value}</span>
              </span>
            ))}
          </div>
          <p className="max-w-xl text-blue-900 font-medium">{innovationScheduleCopy.en.includes}</p>
          <div className="mt-4 max-w-xl rounded-xl border border-blue-200 bg-white/90 p-4 text-blue-900">
            <p className="font-bold">Also in 2027: {innovation2027ScheduleCopy.en.dates}</p>
            <p className="mt-1 text-sm">{innovation2027ScheduleCopy.en.time}</p>
            <Button
              className="mt-3 bg-blue hover:bg-blue-dark text-white text-sm px-6 py-2 font-semibold"
              onClick={() => window.open('https://innovators-serendipity-academy.thrivecart.com/creating-innovation-momentum-jan-2027/', '_blank')}
            >
              Book January 2027 · €670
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
                <p className="text-xs md:text-sm text-blue-200 opacity-90 group-hover:opacity-100 transition-opacity">Former Global VP Innovation at Mondelez | 20+ years of innovation leadership</p>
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
              <h2 className="text-4xl font-bold text-blue-900 mb-4 leading-tight">Why innovation slows down in successful organisations</h2>
              <p className="text-lg text-gray-700 leading-relaxed">Many organisations invest heavily in innovation and still struggle to see results.</p>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 flex-1 flex flex-col">
              <p className="text-lg font-bold text-blue-900 mb-6">Common situations include:</p>
              <div className="space-y-4">
                <div className="flex gap-4 items-start group">
                  <div className="flex-shrink-0 w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center group-hover:bg-red-200 transition-colors">
                    <span className="text-red-600 font-bold text-sm">1</span>
                  </div>
                  <p className="text-gray-700 text-base leading-relaxed pt-1">Initiatives that remain stuck in pilot mode</p>
                </div>
                <div className="flex gap-4 items-start group">
                  <div className="flex-shrink-0 w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center group-hover:bg-red-200 transition-colors">
                    <span className="text-red-600 font-bold text-sm">2</span>
                  </div>
                  <p className="text-gray-700 text-base leading-relaxed pt-1">Unclear or delayed decisions</p>
                </div>
                <div className="flex gap-4 items-start group">
                  <div className="flex-shrink-0 w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center group-hover:bg-red-200 transition-colors">
                    <span className="text-red-600 font-bold text-sm">3</span>
                  </div>
                  <p className="text-gray-700 text-base leading-relaxed pt-1">KPIs that reward short term performance over future growth</p>
                </div>
                <div className="flex gap-4 items-start group">
                  <div className="flex-shrink-0 w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center group-hover:bg-red-200 transition-colors">
                    <span className="text-red-600 font-bold text-sm">4</span>
                  </div>
                  <p className="text-gray-700 text-base leading-relaxed pt-1">Internal processes that unintentionally block new ideas</p>
                </div>
                <div className="flex gap-4 items-start group">
                  <div className="flex-shrink-0 w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center group-hover:bg-red-200 transition-colors">
                    <span className="text-red-600 font-bold text-sm">5</span>
                  </div>
                  <p className="text-gray-700 text-base leading-relaxed pt-1">Teams relying on experience that no longer fits today's challenges</p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-200">
                <p className="text-gray-700 text-base leading-relaxed mb-3"><span className="font-bold text-blue-900">These are not leadership failures.</span> They are predictable barriers that appear as organisations scale.</p>
                <p className="text-blue-900 text-base font-bold leading-relaxed">This program helps leaders recognise those barriers and address them without weakening the core business.</p>
              </div>
            </div>
          </div>

          {/* Right Column - The Solution */}
          <div className="flex flex-col space-y-6">
            <div>
              <h2 className="text-4xl font-bold text-blue-900 mb-4 leading-tight">What this program helps leaders do</h2>
              <p className="text-lg text-gray-700 leading-relaxed">This program gives leaders a clear framework to identify and remove barriers that slow innovation inside established organisations.</p>
            </div>

            <div className="bg-gradient-to-br from-blue-900 to-blue-800 rounded-2xl shadow-xl p-8 border border-blue-700 flex-1 flex flex-col">
              <p className="text-lg font-bold text-white mb-6">Across four live sessions, participants learn how to</p>
              <div className="space-y-4">
                <div className="flex gap-4 items-start group">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-700 rounded-lg flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                    <span className="text-white font-bold text-sm">✓</span>
                  </div>
                  <p className="text-blue-100 text-base leading-relaxed pt-1">Identify the seven most common organisational stumbling blocks</p>
                </div>
                <div className="flex gap-4 items-start group">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-700 rounded-lg flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                    <span className="text-white font-bold text-sm">✓</span>
                  </div>
                  <p className="text-blue-100 text-base leading-relaxed pt-1">Sharpen problem definitions to support better strategic decisions</p>
                </div>
                <div className="flex gap-4 items-start group">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-700 rounded-lg flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                    <span className="text-white font-bold text-sm">✓</span>
                  </div>
                  <p className="text-blue-100 text-base leading-relaxed pt-1">Balance large innovation initiatives with smaller experiments</p>
                </div>
                <div className="flex gap-4 items-start group">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-700 rounded-lg flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                    <span className="text-white font-bold text-sm">✓</span>
                  </div>
                  <p className="text-blue-100 text-base leading-relaxed pt-1">Recognise and manage internal resistance to change</p>
                </div>
                <div className="flex gap-4 items-start group">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-700 rounded-lg flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                    <span className="text-white font-bold text-sm">✓</span>
                  </div>
                  <p className="text-blue-100 text-base leading-relaxed pt-1">Design KPIs that support long term innovation goals</p>
                </div>
                <div className="flex gap-4 items-start group">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-700 rounded-lg flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                    <span className="text-white font-bold text-sm">✓</span>
                  </div>
                  <p className="text-blue-100 text-base leading-relaxed pt-1">Create shared alignment across leadership and teams</p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-blue-700">
                <p className="text-blue-100 text-base leading-relaxed mb-3">Each session combines real world experience, proven frameworks, and guided working sessions that connect directly to current initiatives.</p>
                <p className="text-white text-base font-bold leading-relaxed">The result is clearer decisions, stronger alignment, and steady innovation progress.</p>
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
                title="Early Bird: Save 25% on the full program"
                description="Enroll before 30 June to lock in 25% off our upcoming sessions."
                code="EB2026"
                validity="Valid until 30 June 2026"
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
          <h3 className="text-2xl font-bold text-center mb-6 text-blue-900">Upcoming Sessions</h3>
          <InnovationCourseSchedule language="en" />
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
              <h2 className="text-3xl font-bold mb-8 text-blue-900">Course Details</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm flex flex-col items-center text-center">
                  <UserGroupIcon className="w-8 h-8 text-blue-400 mb-2" />
                  <h4 className="text-lg font-semibold text-blue-800 mb-2">Who Is This For?</h4>
                  <p className="text-base text-gray-700 leading-relaxed"><span className="font-bold">Innovation, strategy, and transformation leaders</span> who need to unblock momentum and future-proof their portfolios.</p>
                </div>
                <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm flex flex-col items-center text-center">
                  <ClockIcon className="w-8 h-8 text-blue-400 mb-2" />
                  <h4 className="text-lg font-semibold text-blue-800 mb-2">Format</h4>
                  <p className="text-base text-gray-700 leading-relaxed"><span className="font-bold">Four 60-minute modules</span>, each combining stories, frameworks, and interactive working sessions.</p>
                </div>
                <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm flex flex-col items-center text-center">
                  <CheckCircleIcon className="w-8 h-8 text-green-500 mb-2" />
                  <h4 className="text-lg font-semibold text-blue-800 mb-2">Outcome</h4>
                  <p className="text-base text-gray-700 leading-relaxed">Walk away with <span className="font-bold">a playbook of mindshifts, tools, and KPIs</span> that keep innovation alive inside complex organisations.</p>
                </div>
              </div>
            </div>

            {/* Course Modules */}
            <div>
              <h2 className="text-3xl font-bold mb-8 text-blue-900">Course Modules</h2>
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
                          <div className="text-sm font-bold text-blue-500 mb-1">MODULE {i + 1}</div>
                          <h3 className="text-xl font-bold text-blue-900 leading-tight">{mod.title.replace(/^Module \d+:\s*/, '')}</h3>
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
                              Teaching (30 min)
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
                              Practical (30 min)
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

                        <p className="mb-3 text-sm font-semibold text-blue-900">{innovationModuleDate(i, 'en')}</p>
                        <p className="mb-3 text-sm font-semibold text-blue-900">{innovationModuleDate(i, 'en', 2027)}</p>
                        <Button
                          className="bg-blue hover:bg-blue-dark text-white text-sm px-8 py-3 font-semibold transition-transform duration-200 hover:scale-105 shadow-sm"
                          onClick={() => window.open(moduleLinks[i], '_blank')}
                        >
                          Book Module {i + 1}
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* How This Program Is Different */}
            <div>
              <h2 className="text-3xl font-bold mb-6 text-blue-900">How this program is different</h2>
              <ul className="text-gray-700 text-lg space-y-3">
                <li className="flex items-start">
                  <CheckCircleIcon className="w-6 h-6 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="font-bold">This program is built specifically for established organisations, Small and Midsized firms.</span>
                </li>
                <li className="flex items-start">
                  <CheckCircleIcon className="w-6 h-6 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="font-bold">It recognises that innovation must operate alongside existing structures, performance expectations, and risk management systems.</span>
                </li>
                <li className="flex items-start">
                  <CheckCircleIcon className="w-6 h-6 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="font-bold">The focus is not on generating more ideas, but on improving decision quality, alignment, and execution.</span>
                </li>
                <li className="flex items-start">
                  <CheckCircleIcon className="w-6 h-6 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="font-bold">Participants work on real challenges from their own organisations, not simulated cases.</span>
                </li>
              </ul>
              <div className="mt-8">
                <Button className="bg-blue hover:bg-blue-dark text-white text-lg px-10 py-4 transition-transform duration-200 hover:scale-105 shadow-lg font-bold" onClick={() => window.open('/w#/bookcart?fcourses=stumbling_blocks_in_innovation', '_blank')}>
                  Book Full Program Now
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
                alt="Stumbling Blocks Course"
                className="w-full h-48 object-cover"
              />

              <div className="p-8">
                <h3 className="text-2xl font-bold text-blue-900 mb-6">Course Overview</h3>

                {/* Course Details */}
                <div className="space-y-3 mb-8 pb-8 border-b border-gray-200">
                  <div className="flex flex-wrap justify-between items-start gap-x-3 gap-y-1">
                    <span className="text-gray-600 font-medium">Next Cohort:</span>
                    <span className="text-blue-900 font-semibold break-words">{innovationScheduleCopy.en.dates}</span>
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
                    <span className="text-gray-600 font-medium">Time:</span>
                    <span className="text-blue-900 font-semibold break-words">{innovationScheduleCopy.en.time}</span>
                  </div>
                </div>

                {/* Topics */}
                <div>
                  <h4 className="text-lg font-bold text-blue-900 mb-4">Topics</h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                      </svg>
                      <span className="text-gray-700">Problem Definition</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      <span className="text-gray-700">Innovation Velocity</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                      </svg>
                      <span className="text-gray-700">Collaboration Models</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                      <span className="text-gray-700">Corporate Immune System</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-gray-700">Future-proof KPIs</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                      </svg>
                      <span className="text-gray-700">Innovation Mindshifts</span>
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
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">What Participants Say</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">Feedback from professionals who completed the program.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="relative bg-white rounded-2xl p-8 border border-blue-100 shadow-sm flex flex-col">
              <div className="text-6xl leading-none text-blue-300 font-serif mb-2" aria-hidden="true">&ldquo;</div>
              <blockquote className="text-lg text-gray-800 leading-relaxed flex-1 mb-6">{t.quote}</blockquote>
              <div className="pt-4 border-t border-blue-100">
                <p className="font-bold text-blue-900">{t.name}</p>
                <p className="text-sm text-gray-500">Program participant</p>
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
              <h3 className="text-2xl font-bold text-blue-900 mb-2">Led by Ingeborg Gasser-Kriss</h3>
              <p className="text-lg font-bold text-blue-700 mb-1">Senior Innovation Advisor, Agent21</p>
              <p className="text-sm text-gray-600 mb-3">Former Global VP Innovation, Mondelez International</p>
              <p className="text-gray-700 text-base leading-relaxed">
                Ingeborg brings 20+ years of marketing and innovation leadership experience across global consumer goods companies. As the architect of the SnackFutures incubator at Mondelez and current board member across Food, FoodTech, and Foodservice companies, she has first-hand experience with what blocks innovation and what helps it thrive. She is Director of Founder Institute Switzerland and mentor at leading accelerators.
              </p>
            </div>
          </div>

          {/* What participants receive - Inline */}
          <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
            <h4 className="text-xl font-bold text-blue-900 mb-4">What participants receive</h4>
            <div className="grid md:grid-cols-2 gap-x-8 gap-y-3">
              <div className="flex items-start gap-2">
                <CheckCircleIcon className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                <span className="text-blue-900">Four live interactive sessions</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircleIcon className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                <span className="text-blue-900">Practical tools and templates for immediate use</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircleIcon className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                <span className="text-blue-900">Peer exchange with other senior leaders</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircleIcon className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                <span className="text-blue-900">Session recordings and supporting materials</span>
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
            Book Full Program Now
          </Button>
        </div>
      </div>
    </section>

    <Footer />
  </div>
  );
};

export default StumblingBlocksCourse;
