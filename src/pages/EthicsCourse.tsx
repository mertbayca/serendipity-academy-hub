import CourseHero from '@/components/courses/CourseHero';
import CourseBody from '@/components/courses/CourseBody';
import { useCourse } from '@/components/booking/useCourses';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { bookingSchema } from '@/data/courses';

const modules = [
  {
    teaching: [
      "Understanding the critical role of business",
      "Exploring the risks fueled by ego and fear",
      "How ethical principles pave the way for long-term success",
      "Framework for ethical decision-making",
      "Building trust through transparent leadership",
      "The connection between ethics and sustainable business growth"
    ],
    practical: [
      "Personal ethics assessment exercise",
      "Innovation risk evaluation workshop",
      "Ethical decision-making scenarios",
      "Group discussion on ethical dilemmas",
      "Action plan for implementing ethical practices"
    ]
  },
  {
    teaching: [
      "Aligning with nature's principles to inspire groundbreaking ideas",
      "Connecting with future needs through intuitive innovation",
      "Understanding our entire being: physical, emotional, mental, spiritual",
      "Developing a resilient Future Mindset",
      "Self-awareness techniques for innovative leaders",
      "Integrating natural ethics into business practices"
    ],
    practical: [
      "Image streaming guided exercise",
      "Self-assessment of our preferences - physical, emotional, mental, spiritual",
      "Future visioning workshop",
      "Nature-inspired innovation brainstorming",
      "Personal leadership development plan"
    ]
  },
  {
    teaching: [
      "Principles of ethical leadership in modern organizations",
      "Focusing on uplifting and empowering others",
      "Helping others achieve their life purpose",
      "How ethical leadership fosters collaboration and innovation",
      "Building high-performing ethical teams",
      "Measuring impact beyond profit"
    ],
    practical: [
      "Ethical Leadership Assessment",
      "Team empowerment strategies workshop",
      "Creating your leadership impact plan",
      "Peer coaching exercises",
      "Developing others action steps"
    ]
  }
];

const content = {
  details: [
    {
      heading: "Who Is This For?",
      body: "Professionals and leaders who want to integrate ethical principles into their innovative efforts and create sustainable impact."
    },
    {
      heading: "Format",
      body: "Three 1-hour modules, each combining teaching with practical exercises. Two schedule options available."
    },
    {
      heading: "Outcome",
      body: "Walk away with an ethical framework for leadership and build credibility with stakeholders for long-term success."
    }
  ],
  topics: [
    "Ethical Leadership",
    "Innovation Ethics",
    "Servant Leadership",
    "Sustainable Business",
    "Natural Ethics",
    "Values-Based Decision Making"
  ],
  introduction: [
    "Are you, as a leader, prioritizing profits at the expense of your values, principles, or even your customers?",
    "Could your actions (knowingly or unknowingly) be harming nature and the environment?",
    "This course offers a chance to reset, adopt a growth mindset, and move forward with integrity, free from guilt and reputational risk."
  ],
  outcomeTitle: "What You'll Walk Away With",
  outcomes: [
    "Making trust your competitive advantage",
    "Aligning leadership with core values and a long-term vision",
    "Navigating complex dilemmas with clarity and confidence",
    "Leading teams with respect and purpose",
    "Fostering sustainable innovation"
  ],
  includes: [
    "3 transformative sessions",
    "Practical ethical frameworks",
    "Leadership development tools",
    "Lifetime access to materials"
  ],
  includesTitle: "What's Included",
  credentials: [
    "Co-Founder & CEO, SunHeart Switzerland AG"
  ],
  biography: (<>
    Karin brings extensive expertise in ethical business leadership and human development. With experience in banking, HR, change management, and corporate coaching, she has devoted her career to fostering sustainable leadership. Her work integrates insights from global cultures, philosophies, and natural principles, applying these to create ethical, regenerative business practices.
  </>),
  modules,
};

export default function EthicsCourse() {
  const course = useCourse('ethics');
  return (
    <div className="course-page course-ethics min-h-screen bg-white">
      {/* Structured Data for AI Crawlers */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Course",
          "name": "Ethics as Strategy: Bring Ethics to Life For Long Term Success",
          "description": "A course for professionals and leaders who want to integrate ethical principles into their innovative efforts and create sustainable impact. Learn to align leadership with core values, navigate complex dilemmas, and make trust your competitive advantage.",
          "provider": {
            "@type": "Organization",
            "name": "Innovators Serendipity Academy",
            "url": "https://www.innovators-serendipity.com",
            "logo": "https://www.innovators-serendipity.com/assets/logo.png"
          },
          "instructor": {
            "@type": "Person",
            "name": "Karin Fuchs-Häseli",
            "jobTitle": "Co-Founder & CEO, SunHeart Switzerland AG",
            "description": "Karin brings extensive expertise in ethical business leadership and human development. With experience in banking, HR, change management, and corporate coaching."
          },
          "educationalLevel": "Intermediate to Advanced",
          "courseMode": "Online",
          "numberOfLessons": 3,
          "timeRequired": "PT3H",
          "teaches": [
            "Ethical Leadership",
            "Innovation Ethics",
            "Servant Leadership",
            "Sustainable Business",
            "Natural Ethics",
            "Values-Based Decision Making"
          ],
          "audience": {
            "@type": "Audience",
            "audienceType": "Professionals and leaders who want to integrate ethical principles into their innovative efforts and create sustainable impact"
          },
          ...bookingSchema(course)
        }).replace(/</g, '\\u003c') }} />
      <Navbar />

      <CourseHero
        course={course}
        lang="en"
        title="Ethics as"
        emphasis="Strategy"
        subtitle="Bring Ethics to Life For Long Term Success"
      />
      <CourseBody course={course} lang="en" content={content} />
      <Footer />
    </div>
  );
}
