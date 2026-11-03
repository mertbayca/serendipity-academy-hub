import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import DiscountBanner from '@/components/DiscountBanner';
import { Button } from '@/components/ui/button';
import { CheckCircleIcon, LightBulbIcon, Cog6ToothIcon, RocketLaunchIcon, UserGroupIcon, ClockIcon, ChevronDownIcon, StarIcon } from '@heroicons/react/24/solid';

const modules = [
  {
    icon: <LightBulbIcon className="w-8 h-8 text-blue-500 mb-2" />, 
    title: "Module 1: What Is AI, Really?",
    teaching: [
      "Welcome and course overview",
      "Short story to illustrate the impact of AI in real life",
      "What AI is, and what it isn't, in simple terms",
      "How AI works: patterns, data, and models",
      "Overview of types of AI tools: text, image, audio, predictive",
      "What AI can and cannot do today",
      "Common AI tools already used in everyday life",
    ],
    practical: [
      "AI & You - Workplace Post-It Wall",
      "Try a Simple AI Tool Together",
      "Quick Myth-Busting Quiz: AI Facts vs Fiction",
      "Worksheet: Map Out 'Where Could AI Fit in My Work Life?'",
    ],
  },
  {
    icon: <Cog6ToothIcon className="w-8 h-8 text-blue-500 mb-2" />, 
    title: "Module 2: Let's Get Practical",
    teaching: [
      "Everyday uses of AI at work: case stories",
      "What makes a good prompt: how to guide AI effectively",
      "Role-based examples: how AI helps in marketing, HR, project management, etc.",
      "Key limitations and risks: bias, misinformation, and privacy",
      "Human + AI partnerships: where people still matter most",
    ],
    practical: [
      "Guided prompt-building exercise",
      "Role scenario challenge in pairs or small groups",
      "Share and discuss: what worked, what surprised you",
      "Optional: note down top tools or ideas to explore later",
    ],
  },
  {
    icon: <RocketLaunchIcon className="w-8 h-8 text-blue-500 mb-2" />, 
    title: "Module 3: AI With Intention",
    teaching: [
      "How to assess an AI tool: value, ethics, accuracy, and impact",
      "The future of work with AI: key trends and shifts",
      "Building an AI-ready mindset: be an explorer, not an expert",
      "Responsible use: when not to trust AI",
      "How to start small and build confidence with AI",
    ],
    practical: [
      "Build your personal 'AI Action Plan': 3 things to try in your role",
      "Reflect on: 'What would you automate, augment, or improve with AI?'",
      "Share your action plan or top insight with the group",
      "Optional takeaway: a DIY 'prompt journal' or weekly learning tracker",
    ],
  },
];

const sessions = [
  {
    id: 1,
    month: 'January 2026',
    dates: [
      { date: 'January 15', day: 'Thu' },
      { date: 'January 22', day: 'Thu' },
      { date: 'January 29', day: 'Thu' }
    ],
    timeslots: ['17:00–18:00 CET'],
    isPopular: true
  }
];

const outcomes = [
  { icon: <CheckCircleIcon className="w-6 h-6 text-green-500 mr-2" />, text: "A basic AI action plan for your job" },
  { icon: <CheckCircleIcon className="w-6 h-6 text-green-500 mr-2" />, text: "Practical exercises to continue at home" },
  { icon: <CheckCircleIcon className="w-6 h-6 text-green-500 mr-2" />, text: "Confidence to try new AI tools" },
  { icon: <CheckCircleIcon className="w-6 h-6 text-green-500 mr-2" />, text: "Clarity on what AI can and can't do" },
  { icon: <CheckCircleIcon className="w-6 h-6 text-green-500 mr-2" />, text: "Desire to keep learning and exploring" },
];

const testimonial = {
  quote: "The AI course from Innovators Serendipity was a game changer for me! I picked up so many practical tips I could apply right away, especially for creative work. Thanks to the clear guidance, I now craft prompts more intentionally and use AI actively for my book project and business ideas. I absolutely recommend it to anyone who wants to use AI creatively and strategically!",
  author: "Simone M.",
  role: "Co-Founder"
};

const heroInfo = [
  { label: "Start Date", value: "January 15, 2026" },
  { label: "Time", value: "17:00–18:00 CET" },
];

const moduleLinks = [
  // Module 1
  "/w#/bookcart?fcourses=module_1_what_is_ai_really",
  // Module 2
  "/w#/bookcart?fcourses=module_2_lets_get_practical",
  // Module 3
  "/w#/bookcart?fcourses=2_module_3_ai_with_intention"
];

const AICourse = () => {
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
        "name": "Be Inspired By AI: Getting Practical with AI for Non-Techies",
        "description": "A comprehensive course for corporate professionals who want to harness AI tools like ChatGPT without becoming programmers. Learn practical AI applications, prompt engineering, and develop an AI action plan for your role.",
        "provider": {
          "@type": "Organization",
          "name": "Innovators Serendipity Academy",
          "url": "https://www.innovators-serendipity.com",
          "logo": "https://www.innovators-serendipity.com/assets/logo.png"
        },
        "instructor": {
          "@type": "Person",
          "name": "Raquel M. Katigbak",
          "jobTitle": "Co-Founder & CEO, SUSI Tech",
          "description": "Raquel is a trusted voice on AI and transformation, with 25+ years in emerging technology and leadership."
        },
        "educationalLevel": "Beginner to Intermediate",
        "courseMode": "Online",
        "hasCourseInstance": {
          "@type": "CourseInstance",
          "courseMode": "Online",
          "startDate": "2026-01-15",
          "duration": "PT3H",
          "inLanguage": "en"
        },
        "numberOfLessons": 3,
        "timeRequired": "PT3H",
        "teaches": [
          "Artificial Intelligence Fundamentals",
          "Prompt Engineering",
          "AI Tools & Applications",
          "Innovation with AI",
          "Responsible AI",
          "Future of Work",
          "Automation Strategy"
        ],
        "audience": {
          "@type": "Audience",
          "audienceType": "Corporate professionals and the general public who want to use AI tools like ChatGPT, but don't want to become programmers"
        },
        "offers": {
          "@type": "Offer",
          "category": "Professional Development",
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
          <h1 className="text-5xl md:text-7xl font-black mb-4 text-blue-900 leading-tight tracking-tight">Be Inspired <span className="block">By AI</span></h1>
          <p className="text-2xl md:text-3xl text-blue-700 mb-6 max-w-xl leading-tight font-semibold">Develop your ideas further by using AI</p>
          <p className="text-lg md:text-xl text-blue-800 mb-3 max-w-xl leading-relaxed">Most of us know AI tools and have tried it. This course is for professionals who seek inspiration: What else can be done with AI? How can it fuel innovation? How can it save time in everyday tasks?</p>
          <p className="text-lg md:text-xl text-blue-700 mb-8 max-w-xl leading-relaxed font-semibold">Be inspired and join our January course!</p>
          <div className="flex flex-wrap gap-4 mb-6">
            {heroInfo.map((item, i) => (
              <span key={i} className="inline-block bg-white/90 border border-blue-200 text-blue-900 text-sm md:text-base rounded-full px-5 py-2 font-semibold shadow-sm">
                <span className="font-bold">{item.label}:</span> <span className="font-bold">{item.value}</span>
              </span>
            ))}
          </div>
          <DiscountBanner
            title="Early Bird: Save 25% on the full program"
            description="Enroll before 30 May to lock in 25% off our upcoming sessions."
            code="EB2026"
            validity="Valid until 30 May 2026"
            className="mt-2"
          />
        </div>
        <div className="flex-1 flex justify-end items-center">
          <div className="relative w-full max-w-2xl group">
            <img
              src="/assets/raquel2.png"
              alt="Raquel M. Katigbak"
              className="w-full h-auto object-cover rounded-xl"
            />
            {/* Credentials Badge */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-blue-900/95 via-blue-900/90 to-transparent rounded-b-xl p-6 transition-all duration-300 group-hover:from-blue-900/98 group-hover:via-blue-900/95">
              <div className="text-white">
                <h3 className="text-xl md:text-2xl font-bold mb-1">Raquel M. Katigbak</h3>
                <p className="text-sm md:text-base font-semibold text-blue-100 mb-2">Co-Founder & CEO, SUSI Tech</p>
                <p className="text-xs md:text-sm text-blue-200 opacity-90 group-hover:opacity-100 transition-opacity">25+ years in emerging technology and leadership</p>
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
      {/* Butlerapp Course Table */}
      <div className="container max-w-7xl mx-auto px-6 relative z-10 mt-8">
        <wscourselist
          className="ws-element"
          fcourses="getting_practical_with_ai_for_non_techies"
          data-ftagsnot="intern"
          data-columns="course,place,price,from,to,info,infolink,remaining,booklink"
          data-fixed-columns="course,place,booklink"
        ></wscourselist>
      </div>
    </section>

    {/* Why Professionals Hesitate Section */}
    <section className="py-16 bg-gradient-to-br from-gray-50 via-purple-50/30 to-gray-50 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-100 rounded-full filter blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-200 rounded-full filter blur-3xl opacity-20 translate-y-1/2 -translate-x-1/2"></div>

      <div className="container max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left Column - The Problem */}
          <div className="space-y-6">
            <div>
              <h2 className="text-4xl font-bold text-blue-900 mb-4 leading-tight">Why professionals hesitate to use AI</h2>
              <p className="text-lg text-gray-700 leading-relaxed">AI tools are everywhere, but many professionals struggle to integrate them meaningfully into their work.</p>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
              <p className="text-lg font-bold text-blue-900 mb-6">Common situations include:</p>
              <div className="space-y-4">
                <div className="flex gap-4 items-start group">
                  <div className="flex-shrink-0 w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center group-hover:bg-orange-200 transition-colors">
                    <span className="text-orange-600 font-bold text-sm">1</span>
                  </div>
                  <p className="text-gray-700 text-base leading-relaxed pt-1">Too many tools and unclear where to start</p>
                </div>
                <div className="flex gap-4 items-start group">
                  <div className="flex-shrink-0 w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center group-hover:bg-orange-200 transition-colors">
                    <span className="text-orange-600 font-bold text-sm">2</span>
                  </div>
                  <p className="text-gray-700 text-base leading-relaxed pt-1">Worry about looking inexperienced or making mistakes</p>
                </div>
                <div className="flex gap-4 items-start group">
                  <div className="flex-shrink-0 w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center group-hover:bg-orange-200 transition-colors">
                    <span className="text-orange-600 font-bold text-sm">3</span>
                  </div>
                  <p className="text-gray-700 text-base leading-relaxed pt-1">Skepticism about whether AI delivers real value or is just hype</p>
                </div>
                <div className="flex gap-4 items-start group">
                  <div className="flex-shrink-0 w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center group-hover:bg-orange-200 transition-colors">
                    <span className="text-orange-600 font-bold text-sm">4</span>
                  </div>
                  <p className="text-gray-700 text-base leading-relaxed pt-1">Concern about producing inaccurate or inappropriate content</p>
                </div>
                <div className="flex gap-4 items-start group">
                  <div className="flex-shrink-0 w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center group-hover:bg-orange-200 transition-colors">
                    <span className="text-orange-600 font-bold text-sm">5</span>
                  </div>
                  <p className="text-gray-700 text-base leading-relaxed pt-1">No time to experiment properly without a structured approach</p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-200">
                <p className="text-gray-700 text-base leading-relaxed mb-3"><span className="font-bold text-blue-900">These are not signs of resistance.</span> They are natural responses to rapid technological change.</p>
                <p className="text-blue-900 text-base font-bold leading-relaxed">This course provides a practical, judgment-free environment to build real AI skills.</p>
              </div>
            </div>
          </div>

          {/* Right Column - The Solution */}
          <div className="space-y-6">
            <div>
              <h2 className="text-4xl font-bold text-blue-900 mb-4 leading-tight">What this course helps professionals do</h2>
              <p className="text-lg text-gray-700 leading-relaxed">Be Inspired By AI gives professionals a clear, practical path to using AI confidently and responsibly in their daily work.</p>
            </div>

            <div className="bg-gradient-to-br from-purple-900 to-purple-800 rounded-2xl shadow-xl p-8 border border-purple-700">
              <p className="text-lg font-bold text-white mb-6">Across three live sessions, participants learn how to</p>
              <div className="space-y-4">
                <div className="flex gap-4 items-start group">
                  <div className="flex-shrink-0 w-8 h-8 bg-purple-700 rounded-lg flex items-center justify-center group-hover:bg-purple-600 transition-colors">
                    <span className="text-white font-bold text-sm">✓</span>
                  </div>
                  <p className="text-purple-100 text-base leading-relaxed pt-1">Identify high-value AI applications specific to their role and industry</p>
                </div>
                <div className="flex gap-4 items-start group">
                  <div className="flex-shrink-0 w-8 h-8 bg-purple-700 rounded-lg flex items-center justify-center group-hover:bg-purple-600 transition-colors">
                    <span className="text-white font-bold text-sm">✓</span>
                  </div>
                  <p className="text-purple-100 text-base leading-relaxed pt-1">Craft effective prompts that produce useful, accurate results</p>
                </div>
                <div className="flex gap-4 items-start group">
                  <div className="flex-shrink-0 w-8 h-8 bg-purple-700 rounded-lg flex items-center justify-center group-hover:bg-purple-600 transition-colors">
                    <span className="text-white font-bold text-sm">✓</span>
                  </div>
                  <p className="text-purple-100 text-base leading-relaxed pt-1">Evaluate AI outputs critically and use AI responsibly</p>
                </div>
                <div className="flex gap-4 items-start group">
                  <div className="flex-shrink-0 w-8 h-8 bg-purple-700 rounded-lg flex items-center justify-center group-hover:bg-purple-600 transition-colors">
                    <span className="text-white font-bold text-sm">✓</span>
                  </div>
                  <p className="text-purple-100 text-base leading-relaxed pt-1">Build confidence through hands-on practice with real scenarios</p>
                </div>
                <div className="flex gap-4 items-start group">
                  <div className="flex-shrink-0 w-8 h-8 bg-purple-700 rounded-lg flex items-center justify-center group-hover:bg-purple-600 transition-colors">
                    <span className="text-white font-bold text-sm">✓</span>
                  </div>
                  <p className="text-purple-100 text-base leading-relaxed pt-1">Create a personalized action plan that integrates AI into daily workflows</p>
                </div>
                <div className="flex gap-4 items-start group">
                  <div className="flex-shrink-0 w-8 h-8 bg-purple-700 rounded-lg flex items-center justify-center group-hover:bg-purple-600 transition-colors">
                    <span className="text-white font-bold text-sm">✓</span>
                  </div>
                  <p className="text-purple-100 text-base leading-relaxed pt-1">Join a community of professionals learning and growing together</p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-purple-700">
                <p className="text-purple-100 text-base leading-relaxed mb-3">Each session balances teaching with hands-on practice, focusing on real work scenarios, not abstract concepts.</p>
                <p className="text-white text-base font-bold leading-relaxed">The result is practical AI skills, confidence to experiment, and a clear plan to continue learning.</p>
              </div>
            </div>
          </div>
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
                  <p className="text-base text-gray-700 leading-relaxed"><span className="font-bold">Corporate professionals</span> and the general public who want to use AI tools like ChatGPT, but don't want to become programmers.</p>
                </div>
                <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm flex flex-col items-center text-center">
                  <ClockIcon className="w-8 h-8 text-blue-400 mb-2" />
                  <h4 className="text-lg font-semibold text-blue-800 mb-2">Format</h4>
                  <p className="text-base text-gray-700 leading-relaxed"><span className="font-bold">Three 1-hour modules</span>, each with 30 minutes of teaching and 30 minutes of practical exercises.</p>
                </div>
                <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm flex flex-col items-center text-center">
                  <CheckCircleIcon className="w-8 h-8 text-green-500 mb-2" />
                  <h4 className="text-lg font-semibold text-blue-800 mb-2">Outcome</h4>
                  <p className="text-base text-gray-700 leading-relaxed">Walk away with a <span className="font-bold">basic AI action plan</span> for your job, practical exercises to continue at home, and the desire to learn more.</p>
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

            {/* Outcomes */}
            <div>
              <h2 className="text-3xl font-bold mb-6 text-blue-900">What You'll Walk Away With</h2>
              <ul className="text-gray-700 text-lg space-y-3">
                {outcomes.map((o, i) => (
                  <li key={i} className="flex items-center">{o.icon}<span className="font-bold">{o.text.split(':')[0]}</span>{o.text.includes(':') ? ':' + o.text.split(':').slice(1).join(':') : ''}</li>
                ))}
              </ul>
              <div className="mt-8">
                <Button className="bg-blue hover:bg-blue-dark text-white text-lg px-10 py-4 transition-transform duration-200 hover:scale-105 shadow-lg font-bold" id="signup" onClick={() => window.open('/w#/bookcart?fcourses=getting_practical_with_ai_for_non_techies', '_blank')}>
                  Book Full Program Now
                </Button>
              </div>
            </div>
          </div>

          {/* Third Column - Course Overview Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden sticky top-24 border border-gray-200">
              {/* Card Image */}
              <img src="/assets/ai-card.jpg" alt="AI Course" className="w-full h-48 object-cover" />

              <div className="p-8">
                <h3 className="text-2xl font-bold text-blue-900 mb-6">Course Overview</h3>

                {/* Course Details */}
                <div className="space-y-3 mb-8 pb-8 border-b border-gray-200">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 font-medium">Start Date:</span>
                    <span className="text-blue-900 font-semibold">January 15, 2026</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 font-medium">Time:</span>
                    <span className="text-blue-900 font-semibold">17:00–18:00 CET</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 font-medium">Format:</span>
                    <span className="text-blue-900 font-semibold">Online Live</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 font-medium">Pace:</span>
                    <span className="text-blue-900 font-semibold">Instructor-led</span>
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
                      <span className="text-gray-700">Artificial Intelligence</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                      <span className="text-gray-700">Prompt Engineering</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                      </svg>
                      <span className="text-gray-700">AI Tools & Applications</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      <span className="text-gray-700">Innovation</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      <span className="text-gray-700">Professional Development</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                      <span className="text-gray-700">Responsible AI</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                      </svg>
                      <span className="text-gray-700">Future of Work</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span className="text-gray-700">Automation Strategy</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Testimonial */}
    <section className="py-12 bg-gray-50">
      <div className="container max-w-3xl mx-auto px-6">
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
          <div className="flex justify-start gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <StarIcon key={i} className="w-5 h-5 text-blue-500" />
            ))}
          </div>
          <p className="text-gray-800 text-base md:text-lg italic mb-4 leading-relaxed">
            "{testimonial.quote}"
          </p>
          <div className="flex items-center gap-3">
            <img
              src="/assets/simone.jpeg"
              alt="Simone M."
              className="w-12 h-12 rounded-full object-cover border-2 border-blue-100"
            />
            <div>
              <p className="font-bold text-base text-blue-900">{testimonial.author}</p>
              <p className="text-gray-600 text-sm">{testimonial.role}</p>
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
            <img src="/assets/raquel.png" alt="Raquel M. Katigbak" className="rounded-xl w-32 h-32 object-cover border-2 border-blue-100 flex-shrink-0" />
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-blue-900 mb-2">Meet Your Instructor</h3>
              <p className="text-lg font-bold text-blue-700 mb-1">Raquel M. Katigbak</p>
              <p className="text-sm text-gray-600 mb-3">Co-Founder & CEO, SUSI Tech</p>
              <p className="text-gray-700 text-base leading-relaxed">
                Raquel is a trusted voice on AI and transformation, with 25+ years in emerging technology and leadership. She helps SMEs grow sustainably through responsible innovation and recently launched <a href="https://www.theaiedge.space" target="_blank" rel="noopener noreferrer" className="text-blue-500 underline hover:text-blue-600">The AI Edge</a>, a platform for executives to explore and adopt AI intentionally.
              </p>
            </div>
          </div>

          {/* What's Included - Inline */}
          <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
            <h4 className="text-xl font-bold text-blue-900 mb-4">What's Included</h4>
            <div className="grid md:grid-cols-2 gap-x-8 gap-y-3">
              <div className="flex items-start gap-2">
                <CheckCircleIcon className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                <span className="text-blue-900">3 live interactive sessions</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircleIcon className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                <span className="text-blue-900">Practical exercises & templates</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircleIcon className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                <span className="text-blue-900">Community access</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircleIcon className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                <span className="text-blue-900">Lifetime course materials</span>
              </div>
            </div>
          </div>
        </div>

        {/* Available Sessions */}
        <div>
          <h3 className="text-2xl font-bold text-center mb-8 text-blue-900">Available Sessions</h3>
          <div className="max-w-md mx-auto">
            {sessions.map((session) => (
              <div key={session.id} className={`bg-white rounded-xl border-2 p-6 relative ${session.isPopular ? 'border-blue-400' : 'border-gray-300'}`}>
                {session.isPopular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue text-white text-xs font-bold px-4 py-1 rounded-full shadow-lg">
                    Up Next
                  </span>
                )}

                <div className="text-center mb-6">
                  <h4 className="text-xl font-bold text-blue-900 mb-2">{session.month}</h4>
                  <div className="flex justify-center items-center gap-2">
                    <ClockIcon className="w-5 h-5 text-blue-500" />
                    <span className="text-sm text-gray-600 font-medium">{session.timeslots[0]}</span>
                  </div>
                </div>

                {/* Session Dates */}
                <div className="space-y-2">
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
          <Button className="bg-blue hover:bg-blue-dark text-white text-lg px-8 py-6 transition-transform duration-200 hover:scale-105 shadow-lg" id="signup" onClick={() => window.open('/w#/bookcart?fcourses=getting_practical_with_ai_for_non_techies', '_blank')}>
            Book Full Program Now
          </Button>
        </div>
      </div>
    </section>

    <Footer />
  </div>
  );
};

export default AICourse; 
