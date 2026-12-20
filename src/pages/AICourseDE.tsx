import CourseHero from '@/components/courses/CourseHero';
import CourseBody from '@/components/courses/CourseBody';
import { useCourse } from '@/components/booking/useCourses';
import Navbar from '@/components/Navbar';
import FooterDE from '@/components/FooterDE';

const modules = [
  {
    teaching: [
      "Begrüßung und Kursübersicht",
      "Kurzgeschichte zur Veranschaulichung der Auswirkungen von KI im wirklichen Leben",
      "Was KI ist und was nicht, in einfachen Worten",
      "So funktioniert KI: Muster, Daten und Modelle",
      "Übersicht über die Arten von KI-Tools: Text, Bild, Audio, prädiktiv",
      "Was KI heute kann und was nicht",
      "Gängige KI-Tools, die bereits im Alltag eingesetzt werden"
    ],
    practical: [
      "KI & Sie – Post-It-Wand am Arbeitsplatz",
      "Probieren Sie gemeinsam ein einfaches KI-Tool aus",
      "Kurzes Quiz zur Mythenzerstörung: KI-Fakten vs. Fiktion",
      "Arbeitsblatt: Planen Sie, wie KI in mein Arbeitsleben passen könnte"
    ]
  },
  {
    teaching: [
      "KI-Einsatz im Arbeitsalltag: Fallbeispiele",
      "Was eine gute Eingabeaufforderung ausmacht: So steuern Sie KI effektiv",
      "Rollenbasierte Beispiele: Wie KI in Marketing, Personalwesen, Projektmanagement usw. hilft",
      "Wichtige Einschränkungen und Risiken: Voreingenommenheit, Fehlinformationen und Datenschutz",
      "Mensch-KI-Partnerschaften: Wo der Mensch immer noch am wichtigsten ist"
    ],
    practical: [
      "Geführte Übung zum Erstellen von Eingabeaufforderungen",
      "Rollenspiel-Challenge zu zweit oder in kleinen Gruppen",
      "Teilen und diskutieren Sie: Was hat funktioniert, was hat Sie überrascht",
      "Optional: Notieren Sie sich die wichtigsten Tools oder Ideen, um sie später zu erkunden"
    ]
  },
  {
    teaching: [
      "So bewerten Sie ein KI-Tool: Wert, Ethik, Genauigkeit und Wirkung",
      "Die Zukunft der Arbeit mit KI: wichtige Trends und Veränderungen",
      "Aufbau einer KI-fähigen Denkweise: Seien Sie ein Entdecker, kein Experte",
      "Verantwortungsvoller Einsatz: Wann man KI nicht vertrauen kann",
      "So fangen Sie klein an und gewinnen Vertrauen in die KI"
    ],
    practical: [
      "Erstellen Sie Ihren persönlichen KI-Aktionsplan: 3 Dinge, die Sie in Ihrer Rolle ausprobieren sollten",
      "Überlegen Sie: Was würden Sie mit KI automatisieren, erweitern oder verbessern?",
      "Teilen Sie Ihren Aktionsplan oder Ihre wichtigsten Erkenntnisse mit der Gruppe",
      "Optionales Mitbringsel: ein selbstgemachtes Prompt Journal oder ein wöchentlicher Lerntracker"
    ]
  }
];

const testimonial = {
  quote: "Der AI-Kurs von Innovators Serendipity war ein Gamechanger für mich! Ich habe so viele praxisnahe Tipps mitgenommen, die ich sofort umsetzen konnte – besonders fürs kreative Arbeiten. Dank der klaren Anleitungen kann ich jetzt nicht nur gezielter prompten, sondern setze KI aktiv für mein eigenes Buchprojekt und meine Business-Ideen ein. Absolute Empfehlung für alle, die KI kreativ und strategisch nutzen wollen!",
  author: "Simone M.",
  role: "Co-Founder"
};

const content = {
  details: [
    {
      heading: "Für wen ist dieser Kurs?",
      body: "Unternehmensprofis und die breite Öffentlichkeit, die KI-Tools wie ChatGPT nutzen möchten, ohne Programmierer zu werden."
    },
    {
      heading: "Format",
      body: "Drei 1-Stunden-Module, jeweils mit 30 Minuten Unterricht und 30 Minuten praktischen Übungen."
    },
    {
      heading: "Ergebnis",
      body: "Gehen Sie mit einem grundlegenden KI-Aktionsplan für Ihren Job, praktischen Übungen zum Weiterführen zu Hause und dem Wunsch, mehr zu lernen."
    }
  ],
  perspectives: [
    {
      title: "Warum Fachleute zögern, KI zu nutzen",
      intro: "KI-Tools sind überall, aber viele Fachleute haben Schwierigkeiten, sie sinnvoll in ihre Arbeit zu integrieren.",
      heading: "Häufige Situationen umfassen:",
      points: [
        "Zu viele Tools und unklar, wo man anfangen soll",
        "Sorge, unerfahren zu wirken oder Fehler zu machen",
        "Skepsis, ob KI echten Wert liefert oder nur Hype ist",
        "Bedenken, ungenaue oder unangemessene Inhalte zu produzieren",
        "Keine Zeit, ohne strukturierten Ansatz richtig zu experimentieren"
      ],
      summary: [
        "Dies sind keine Anzeichen von Widerstand. Sie sind natürliche Reaktionen auf schnellen technologischen Wandel.",
        "Dieser Kurs bietet eine praktische, urteilsfreie Umgebung, um echte KI-Fähigkeiten aufzubauen."
      ]
    },
    {
      title: "Was dieser Kurs Fachleuten ermöglicht",
      intro: "Be Inspired By AI gibt Fachleuten einen klaren, praktischen Weg, um KI selbstbewusst und verantwortungsvoll in ihrer täglichen Arbeit zu nutzen.",
      heading: "In drei Live-Sessions lernen Teilnehmer, wie sie",
      points: [
        "Hochwertige KI-Anwendungen identifizieren, die spezifisch für ihre Rolle und Branche sind",
        "Effektive Prompts erstellen, die nützliche, genaue Ergebnisse liefern",
        "KI-Ergebnisse kritisch bewerten und KI verantwortungsvoll nutzen",
        "Selbstvertrauen durch praktische Übungen mit realen Szenarien aufbauen",
        "Einen personalisierten Aktionsplan erstellen, der KI in tägliche Arbeitsabläufe integriert",
        "Einer Community von Fachleuten beitreten, die gemeinsam lernen und wachsen"
      ],
      summary: [
        "Jede Session balanciert Unterricht mit praktischer Übung und konzentriert sich auf reale Arbeitsszenarien, nicht auf abstrakte Konzepte.",
        "Das Ergebnis sind praktische KI-Fähigkeiten, Vertrauen zum Experimentieren und ein klarer Plan zum Weiterlernen."
      ]
    }
  ],
  topics: [
    "Künstliche Intelligenz",
    "Prompt Engineering",
    "KI-Tools & Anwendungen",
    "Innovation",
    "Professionelle Entwicklung",
    "Verantwortungsvolle KI",
    "Zukunft der Arbeit",
    "Automatisierungsstrategie"
  ],
  introduction: [
    "Die meisten von uns kennen KI-Tools und haben sie ausprobiert.",
    "Dieser Kurs richtet sich an Fachleute, die Inspiration suchen: Was lässt sich mit KI noch tun? Wie kann sie Innovationen vorantreiben? Wie spart sie Zeit bei alltäglichen Aufgaben?",
    "Lassen Sie sich inspirieren und nehmen Sie an unserem nächsten Kurs teil!"
  ],
  outcomeTitle: "Was Sie mitnehmen werden",
  outcomes: [
    "Ein grundlegender KI-Aktionsplan für Ihren Job",
    "Praktische Übungen zum Weiterführen zu Hause",
    "Selbstvertrauen, neue KI-Tools auszuprobieren",
    "Klarheit darüber, was KI kann und was nicht",
    "Den Wunsch, weiter zu lernen und zu erkunden"
  ],
  includes: [
    "3 live-interaktive Sessions",
    "Praktische Übungen & Vorlagen",
    "Zugang zur Community",
    "Lebenslanger Zugriff auf Kursmaterialien"
  ],
  includesTitle: "Was ist enthalten",
  credentials: [
    "Mitgründerin & CEO, SUSI Tech"
  ],
  biography: (<>
    Raquel ist eine vertrauenswürdige Stimme zu KI und Transformation, mit über 25 Jahren Erfahrung in aufstrebenden Technologien und Führung. Sie hilft KMUs durch verantwortungsvolle Innovation nachhaltig zu wachsen und hat kürzlich <a href="https://www.theaiedge.space" target="_blank" rel="noopener noreferrer" className="underline">The AI Edge</a> gestartet, eine Plattform für Führungskräfte, um KI gezielt zu erkunden und einzusetzen.
  </>),
  modules,
  reviews: [{ ...testimonial, name: testimonial.author, portrait: "/assets/simone.jpeg" }],
};

export default function AICourseDE() {
  const course = useCourse('ai');
  return (
    <div className="course-page course-ai min-h-screen bg-white">
      <Navbar />
      <CourseHero
        course={course}
        lang="de"
        title="Lassen Sie sich inspirieren"
        emphasis="von KI"
        subtitle="Entwickeln Sie Ihre Ideen weiter, indem Sie KI einsetzen"
      />
      <CourseBody course={course} lang="de" content={content} />
      <FooterDE />
    </div>
  );
}
