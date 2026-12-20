import CourseHero from '@/components/courses/CourseHero';
import CourseBody from '@/components/courses/CourseBody';
import { useCourse } from '@/components/booking/useCourses';
import Navbar from '@/components/Navbar';
import FooterDE from '@/components/FooterDE';

const modules = [
  {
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

const content = {
  details: [
    {
      heading: "Für wen ist dieser Kurs?",
      body: "Leiter*innen für Innovation, Strategie und Transformation, die ihr Momentum zurückgewinnen und ihr Portfolio zukunftssicher machen wollen."
    },
    {
      heading: "Format",
      body: "Vier Module à 60 Minuten, mit Geschichten, Frameworks und interaktiven Arbeitssessions."
    },
    {
      heading: "Ergebnis",
      body: "Sie erhalten ein Playbook mit Mindshifts, Tools und KPIs, das Innovation in komplexen Organisationen lebendig hält."
    }
  ],
  perspectives: [
    {
      title: "Warum Innovation in erfolgreichen Organisationen verlangsamt",
      intro: "Viele Organisationen investieren stark in Innovation und haben dennoch Schwierigkeiten, Ergebnisse zu sehen.",
      heading: "Häufige Situationen umfassen:",
      points: [
        "Initiativen, die im Pilotmodus stecken bleiben",
        "Unklare oder verzögerte Entscheidungen",
        "KPIs, die kurzfristige Leistung statt zukünftiges Wachstum belohnen",
        "Interne Prozesse, die neue Ideen unbeabsichtigt blockieren",
        "Teams, die sich auf Erfahrungen verlassen, die nicht mehr zu heutigen Herausforderungen passen"
      ],
      summary: [
        "Dies sind keine Führungsfehler. Es sind vorhersehbare Barrieren, die auftreten, wenn Organisationen wachsen.",
        "Dieses Programm hilft Führungskräften, diese Barrieren zu erkennen und anzugehen, ohne das Kerngeschäft zu schwächen."
      ]
    },
    {
      title: "Was dieses Programm Führungskräften ermöglicht",
      intro: "Stolpersteine in der Innovation gibt Führungskräften ein klares Framework, um Barrieren zu identifizieren und zu beseitigen, die Innovation in etablierten Organisationen verlangsamen.",
      heading: "In vier Live-Sessions lernen Teilnehmer, wie sie",
      points: [
        "Die sieben häufigsten organisatorischen Stolpersteine identifizieren",
        "Problemdefinitionen schärfen, um bessere strategische Entscheidungen zu unterstützen",
        "Große Innovationsinitiativen mit kleineren Experimenten ausbalancieren",
        "Internen Widerstand gegen Veränderungen erkennen und managen",
        "KPIs gestalten, die langfristige Innovationsziele unterstützen",
        "Gemeinsame Ausrichtung über Führung und Teams hinweg schaffen"
      ],
      summary: [
        "Jede Session kombiniert reale Erfahrungen, bewährte Frameworks und angeleitete Arbeitssessions, die direkt an aktuelle Initiativen anknüpfen.",
        "Das Ergebnis sind klarere Entscheidungen, stärkere Ausrichtung und stetiger Innovationsfortschrift."
      ]
    }
  ],
  topics: [
    "Problemdefinition",
    "Innovationsgeschwindigkeit",
    "Kollaborationsmodelle",
    "Corporate Immunsystem",
    "Zukunftssichere KPIs",
    "Innovations-Mindshifts"
  ],
  introduction: [
    "Die meisten Innovationsbemühungen scheitern nicht an fehlenden Ideen, sondern daran, dass Organisationen schützen, was bereits funktioniert.",
    "Dieses Programm hilft Führungskräften, wiederkehrende Barrieren zu identifizieren und Maßnahmen zu ergreifen, die Initiativen tatsächlich voranbringen.",
    "Fokus liegt auf der Beseitigung praktischer Barrieren, die Innovation in etablierten Organisationen verlangsamen.",
    "Das Gesamtprogramm umfasst alle vier Online-Live-Sessions à 60 Minuten."
  ],
  outcomeTitle: "Wie sich dieses Programm unterscheidet",
  outcomes: [
    "Dieses Programm ist speziell für etablierte Organisationen, kleine und mittelständische Unternehmen konzipiert.",
    "Es erkennt an, dass Innovation neben bestehenden Strukturen, Leistungserwartungen und Risikomanagementsystemen operieren muss.",
    "Der Fokus liegt nicht darauf, mehr Ideen zu generieren, sondern Entscheidungsqualität, Ausrichtung und Umsetzung zu verbessern.",
    "Teilnehmer arbeiten an echten Herausforderungen aus ihren eigenen Organisationen, nicht an simulierten Fällen."
  ],
  includes: [
    "Vier interaktive Live-Sessions",
    "Praktische Tools und Vorlagen zur sofortigen Verwendung",
    "Austausch mit anderen Senior-Führungskräften",
    "Sitzungsaufzeichnungen und Unterstützungsmaterialien"
  ],
  includesTitle: "Was Teilnehmer erhalten",
  credentials: [
    "Senior Innovation Advisor, Agent21",
    "Ehemalige Global VP Innovation, Mondelez International"
  ],
  biography: (<>
    Ingeborg bringt 20 Jahre Marketing- und Innovationsexpertise aus globalen Konsumgüterunternehmen mit. Als Initiatorin des SnackFutures-Inkubators bei Mondelez und aktuelle Beirätin in Unternehmen sowie Startups der Bereiche Food, FoodTech und Foodservice hat sie aus erster Hand erlebt, was Innovation blockiert und was sie gedeihen lässt. Sie ist Direktorin des Founder Institute Schweiz und Mentorin führender Acceleratoren.
  </>),
  modules,
  reviews: testimonials,
};

export default function StumblingBlocksCourseDE() {
  const course = useCourse('innovation');
  return (
    <div className="course-page course-innovation min-h-screen bg-white">
      <Navbar />

      <CourseHero
        course={course}
        lang="de"
        title="Innovations&shy;momentum"
        emphasis="erzeugen"
        subtitle="Ein Live-Programm zur Entblockierung von Innovation in etablierten Organisationen"
      />
      <CourseBody course={course} lang="de" content={content} />
      <FooterDE />
    </div>
  );
}
