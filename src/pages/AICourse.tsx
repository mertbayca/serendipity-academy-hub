import CourseHero from '@/components/courses/CourseHero';
import CourseBody from '@/components/courses/CourseBody';
import { useCourse } from '@/components/booking/useCourses';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { bookingSchema } from '@/data/courses';

const modules = [
  {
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

const testimonial = {
  quote: "The AI course from Innovators Serendipity was a game changer for me! I picked up so many practical tips I could apply right away, especially for creative work. Thanks to the clear guidance, I now craft prompts more intentionally and use AI actively for my book project and business ideas. I absolutely recommend it to anyone who wants to use AI creatively and strategically!",
  author: "Simone M.",
  role: "Co-Founder"
};

const content = {
  details: [
    {
      heading: "Who Is This For?",
      body: "Corporate professionals and the general public who want to use AI tools like ChatGPT, but don't want to become programmers."
    },
    {
      heading: "Format",
      body: "Three 1-hour modules, each with 30 minutes of teaching and 30 minutes of practical exercises."
    },
    {
      heading: "Outcome",
      body: "Walk away with a basic AI action plan for your job, practical exercises to continue at home, and the desire to learn more."
    }
  ],
  perspectives: [
    {
      title: "Why professionals hesitate to use AI",
      intro: "AI tools are everywhere, but many professionals struggle to integrate them meaningfully into their work.",
      heading: "Common situations include:",
      points: [
        "Too many tools and unclear where to start",
        "Worry about looking inexperienced or making mistakes",
        "Skepticism about whether AI delivers real value or is just hype",
        "Concern about producing inaccurate or inappropriate content",
        "No time to experiment properly without a structured approach"
      ],
      summary: [
        "These are not signs of resistance. They are natural responses to rapid technological change.",
        "This course provides a practical, judgment-free environment to build real AI skills."
      ]
    },
    {
      title: "What this course helps professionals do",
      intro: "Be Inspired By AI gives professionals a clear, practical path to using AI confidently and responsibly in their daily work.",
      heading: "Across three live sessions, participants learn how to",
      points: [
        "Identify high-value AI applications specific to their role and industry",
        "Craft effective prompts that produce useful, accurate results",
        "Evaluate AI outputs critically and use AI responsibly",
        "Build confidence through hands-on practice with real scenarios",
        "Create a personalized action plan that integrates AI into daily workflows",
        "Join a community of professionals learning and growing together"
      ],
      summary: [
        "Each session balances teaching with hands-on practice, focusing on real work scenarios, not abstract concepts.",
        "The result is practical AI skills, confidence to experiment, and a clear plan to continue learning."
      ]
    }
  ],
  topics: [
    "Artificial Intelligence",
    "Prompt Engineering",
    "AI Tools & Applications",
    "Innovation",
    "Professional Development",
    "Responsible AI",
    "Future of Work",
    "Automation Strategy"
  ],
  introduction: [
    "Most of us know AI tools and have tried it.",
    "This course is for professionals who seek inspiration: What else can be done with AI? How can it fuel innovation? How can it save time in everyday tasks?",
    "Be inspired and join our next course!"
  ],
  outcomeTitle: "What You'll Walk Away With",
  outcomes: [
    "A basic AI action plan for your job",
    "Practical exercises to continue at home",
    "Confidence to try new AI tools",
    "Clarity on what AI can and can't do",
    "Desire to keep learning and exploring"
  ],
  includes: [
    "3 live interactive sessions",
    "Practical exercises & templates",
    "Community access",
    "Lifetime course materials"
  ],
  includesTitle: "What's Included",
  credentials: [
    "Co-Founder & CEO, SUSI Tech"
  ],
  biography: (<>
    Raquel is a trusted voice on AI and transformation, with 25+ years in emerging technology and leadership. She helps SMEs grow sustainably through responsible innovation and recently launched <a href="https://www.theaiedge.space" target="_blank" rel="noopener noreferrer" className="underline">The AI Edge</a>, a platform for executives to explore and adopt AI intentionally.
  </>),
  modules,
  reviews: [{ ...testimonial, name: testimonial.author, portrait: "/assets/simone.jpeg" }],
};

export default function AICourse() {
  const course = useCourse('ai');
  return (
    <div className="course-page course-ai min-h-screen bg-white">
      {/* Structured Data for AI Crawlers */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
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
          ...bookingSchema(course)
        }).replace(/</g, '\\u003c') }} />
      <Navbar />
      <CourseHero
        course={course}
        lang="en"
        title="Be Inspired"
        emphasis="By AI"
        subtitle="Develop your ideas further by using AI"
      />
      <CourseBody course={course} lang="en" content={content} />
      <Footer />
    </div>
  );
}
