import CourseHero from '@/components/courses/CourseHero';
import CourseBody from '@/components/courses/CourseBody';
import { useCourse } from '@/components/booking/useCourses';
import Navbar from '@/components/Navbar';
import FooterDE from '@/components/FooterDE';

const modules = [
  {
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

const content = {
  details: [
    {
      heading: "Für wen ist dieser Kurs?",
      body: "Fachleute und Führungskräfte, die ethische Prinzipien in ihre Innovationsbemühungen integrieren und nachhaltige Wirkung erzielen möchten."
    },
    {
      heading: "Format",
      body: "Drei 1-Stunden-Module, die jeweils Lehre mit praktischen Übungen kombinieren. Zwei Terminoptionen verfügbar."
    },
    {
      heading: "Ergebnis",
      body: "Gehen Sie mit einem ethischen Framework für Führung und bauen Sie Glaubwürdigkeit bei Stakeholdern auf für langfristigen Erfolg."
    }
  ],
  topics: [
    "Ethische Führung",
    "Innovationsethik",
    "Servant Leadership",
    "Nachhaltiges Geschäft",
    "Natürliche Ethik",
    "Wertebasierte Entscheidungsfindung"
  ],
  introduction: [
    "Priorisieren Sie als Führungskraft Gewinne auf Kosten Ihrer Werte, Prinzipien oder sogar Ihrer Kunden?",
    "Könnten Ihre Handlungen (wissentlich oder unwissentlich) der Natur und der Umwelt schaden?",
    "Dieser Kurs bietet die Chance, neu zu beginnen, eine Wachstumsmentalität anzunehmen und mit Integrität voranzugehen, frei von Schuld und Reputationsrisiko."
  ],
  outcomeTitle: "Was Sie mitnehmen werden",
  outcomes: [
    "Vertrauen zu Ihrem Wettbewerbsvorteil machen",
    "Führung mit Kernwerten und langfristiger Vision ausrichten",
    "Komplexe Dilemmata mit Klarheit und Vertrauen navigieren",
    "Teams mit Respekt und Zweck führen",
    "Nachhaltige Innovation fördern"
  ],
  includes: [
    "3 transformative Sitzungen",
    "Praktische ethische Frameworks",
    "Führungsentwicklungstools",
    "Lebenslanger Zugang zu Materialien"
  ],
  includesTitle: "Was ist enthalten",
  credentials: [
    "Mitgründerin & CEO, SunHeart Switzerland AG"
  ],
  biography: (<>
    Karin bringt umfassende Erfahrung in ethischer Unternehmensführung und menschlicher Entwicklung mit. Mit Erfahrung im Bankwesen, HR, Change Management und Unternehmenscoaching hat sie ihre Laufbahn der Förderung nachhaltiger Führung gewidmet. Ihre Arbeit integriert Erkenntnisse aus globalen Kulturen, Philosophien und Naturprinzipien und wendet diese an, um ethische, regenerative Geschäftspraktiken zu schaffen.
  </>),
  modules,
};

export default function EthicsCourseDE() {
  const course = useCourse('ethics');
  return (
    <div className="course-page course-ethics min-h-screen bg-white">
      <Navbar />

      <CourseHero
        course={course}
        lang="de"
        title="Ethik als"
        emphasis="Strategie"
        subtitle="Ethik für langfristigen Erfolg zum Leben erwecken"
      />
      <CourseBody course={course} lang="de" content={content} />
      <FooterDE />
    </div>
  );
}
