import CourseHero from '@/components/courses/CourseHero';
import CourseBody from '@/components/courses/CourseBody';
import { useCourse } from '@/components/booking/useCourses';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { bookingSchema } from '@/data/courses';

const modules = [
  {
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

const content = {
  details: [
    {
      heading: "Who Is This For?",
      body: "Innovation, strategy, and transformation leaders who need to unblock momentum and future-proof their portfolios."
    },
    {
      heading: "Format",
      body: "Four 60-minute modules, each combining stories, frameworks, and interactive working sessions."
    },
    {
      heading: "Outcome",
      body: "Walk away with a playbook of mindshifts, tools, and KPIs that keep innovation alive inside complex organisations."
    }
  ],
  perspectives: [
    {
      title: "Why innovation slows down in successful organisations",
      intro: "Many organisations invest heavily in innovation and still struggle to see results.",
      heading: "Common situations include:",
      points: [
        "Initiatives that remain stuck in pilot mode",
        "Unclear or delayed decisions",
        "KPIs that reward short term performance over future growth",
        "Internal processes that unintentionally block new ideas",
        "Teams relying on experience that no longer fits today's challenges"
      ],
      summary: [
        "These are not leadership failures. They are predictable barriers that appear as organisations scale.",
        "This program helps leaders recognise those barriers and address them without weakening the core business."
      ]
    },
    {
      title: "What this program helps leaders do",
      intro: "This program gives leaders a clear framework to identify and remove barriers that slow innovation inside established organisations.",
      heading: "Across four live sessions, participants learn how to",
      points: [
        "Identify the seven most common organisational stumbling blocks",
        "Sharpen problem definitions to support better strategic decisions",
        "Balance large innovation initiatives with smaller experiments",
        "Recognise and manage internal resistance to change",
        "Design KPIs that support long term innovation goals",
        "Create shared alignment across leadership and teams"
      ],
      summary: [
        "Each session combines real world experience, proven frameworks, and guided working sessions that connect directly to current initiatives.",
        "The result is clearer decisions, stronger alignment, and steady innovation progress."
      ]
    }
  ],
  topics: [
    "Problem Definition",
    "Innovation Velocity",
    "Collaboration Models",
    "Corporate Immune System",
    "Future-proof KPIs",
    "Innovation Mindshifts"
  ],
  introduction: [
    "Most innovation efforts stall not because of ideas, but because organisations protect what already works.",
    "This program helps leaders identify recurring barriers and take action that actually moves initiatives forward.",
    "Focus is on removing practical barriers that slow innovation inside established organisations.",
    "The full program includes all four 60-minute online live sessions."
  ],
  outcomeTitle: "How this program is different",
  outcomes: [
    "This program is built specifically for established organisations, Small and Midsized firms.",
    "It recognises that innovation must operate alongside existing structures, performance expectations, and risk management systems.",
    "The focus is not on generating more ideas, but on improving decision quality, alignment, and execution.",
    "Participants work on real challenges from their own organisations, not simulated cases."
  ],
  includes: [
    "Four live interactive sessions",
    "Practical tools and templates for immediate use",
    "Peer exchange with other senior leaders",
    "Session recordings and supporting materials"
  ],
  includesTitle: "What participants receive",
  credentials: [
    "Senior Innovation Advisor, Agent21",
    "Former Global VP Innovation, Mondelez International"
  ],
  biography: (<>
    Ingeborg brings 20+ years of marketing and innovation leadership experience across global consumer goods companies. As the architect of the SnackFutures incubator at Mondelez and current board member across Food, FoodTech, and Foodservice companies, she has first-hand experience with what blocks innovation and what helps it thrive. She is Director of Founder Institute Switzerland and mentor at leading accelerators.
  </>),
  modules,
  reviews: testimonials,
};

export default function StumblingBlocksCourse() {
  const course = useCourse('innovation');
  return (
    <div className="course-page course-innovation min-h-screen bg-white">
      {/* Structured Data for AI Crawlers */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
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
          ...bookingSchema(course)
        }).replace(/</g, '\\u003c') }} />
      <Navbar />

      <CourseHero
        course={course}
        lang="en"
        title="Creating Innovation"
        emphasis="Momentum"
        subtitle="A live program to unblock innovation inside established organisations"
      />
      <CourseBody course={course} lang="en" content={content} />
      <Footer />
    </div>
  );
}
