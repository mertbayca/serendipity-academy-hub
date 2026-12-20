import raquelPortrait from '../../../assets/courses/raquel.jpg';
import ingeborgPortrait from '../../../assets/courses/ingeborg.jpg';
import karinPortrait from '../../../assets/courses/karin.jpg';

export const SPEED_ITEMS = [
  {
    letter: 'S',
    title: 'Safe Space',
    description: 'Honesty requires trust.',
  },
  {
    letter: 'P',
    title: 'Peers',
    description: 'Five experienced perspectives see what one person cannot.',
  },
  {
    letter: 'E',
    title: 'Experiences',
    description: 'Real experience becomes collective intelligence.',
  },
  {
    letter: 'E',
    title: 'Exploring',
    description: 'Better questions before faster answers.',
  },
  {
    letter: 'D',
    title: 'Dedicated Partners',
    description: 'Challenge, accountability and support throughout the year.',
  },
];

export const EXAMPLE_CONTRIBUTORS = [
  {
    name: 'Raquel M. Katigbak',
    domain: 'AI & Responsible Technology',
    role: 'Co-Founder & CEO, SUSI Tech · 25+ years in tech leadership',
    image: raquelPortrait,
  },
  {
    name: 'Ingeborg Gasser-Kriss',
    domain: 'Innovation & Transformation',
    role: 'Senior Innovation Advisor · Former Global VP Innovation, Mondelēz',
    image: ingeborgPortrait,
  },
  {
    name: 'Karin Fuchs-Häseli',
    domain: 'Ethics & Organisational Leadership',
    role: 'Co-Founder & CEO, SunHeart Switzerland AG',
    image: karinPortrait,
  },
];

export const FIT_CHECKLIST = [
  'You make decisions that matter.',
  'You carry questions you cannot easily discuss inside your organisation.',
  'You value challenge more than validation.',
  'You bring experience, curiosity and a willingness to say “I don’t know.”',
  'You can commit approximately six hours each month.',
];

export const INCLUDED_ITEMS = [
  '12 four-hour Deep Dives (two dedicated entirely to your questions)',
  '24 individual 60-minute Executive Coaching sessions',
  'One consistent Chair throughout the entire year',
  'Five carefully matched peers',
  'Relevant expert perspectives from the wider ISA ecosystem',
  'Selected ISA learning experiences',
  'Community and ongoing peer accountability',
  'An annual in-person experience',
];

export const FAQ_ITEMS = [
  {
    q: 'What is the ISA Mastermind?',
    a: 'A twelve-month executive peer advisory and development Circle combining monthly peer Deep Dives with individual Executive Coaching.',
  },
  {
    q: 'How many people are in a Circle?',
    a: 'A maximum of six participants plus one experienced Chair.',
  },
  {
    q: 'How often do we meet?',
    a: 'One four-hour Deep Dive and two individual 60-minute coaching sessions each month.',
  },
  {
    q: 'How much time should I invest?',
    a: 'Approximately six scheduled hours each month, plus any personal preparation.',
  },
  {
    q: 'Do I need to be a CEO?',
    a: 'No. Experience, mindset and willingness to contribute matter more than titles.',
  },
  {
    q: 'How are participants selected?',
    a: 'A personal conversation, complementary thinking styles, diverse experience, aligned values and review of relevant competitive conflicts.',
  },
  {
    q: 'What topics can I bring?',
    a: 'Any meaningful leadership, business, strategic or personal-development challenge.',
  },
  {
    q: 'Is everything confidential?',
    a: 'Members agree to a clear confidentiality commitment; disclosure outside the Circle requires explicit agreement.',
  },
  {
    q: 'What does it cost?',
    a: 'The proposed founding rate is €8,900 per person for a year. The planned regular rate is €11,900. We confirm the price, tax, payment schedule and travel costs before you commit.',
  },
];

const germanFaq = [
  [
    'Was ist ISA Mastermind?',
    'Ein Jahr lang arbeitest du mit einem persönlichen Beirat an deinen Entscheidungen. Monatliche Deep Dives und individuelles Executive Coaching ergänzen sich.',
  ],
  ['Wie gross ist der Circle?', 'Höchstens sechs Mitglieder und ein erfahrener Chair.'],
  [
    'Wie oft treffen wir uns?',
    'Einmal im Monat trefft ihr euch für vier Stunden. Vorher und nachher sprichst du jeweils eine Stunde allein mit deinem Chair.',
  ],
  ['Wie viel Zeit brauche ich?', 'Rund sechs Stunden im Monat zuzüglich deiner persönlichen Vorbereitung.'],
  [
    'Muss ich CEO sein?',
    'Nein. Es zählt, welche Erfahrung du einbringst und wie offen du für andere Sichtweisen bist.',
  ],
  [
    'Wie wählt ihr die Mitglieder aus?',
    'Im Gespräch prüfen wir Ziele, Werte, Denkweisen und mögliche Interessenkonflikte. Die Erfahrungen der Mitglieder sollen sich ergänzen.',
  ],
  [
    'Welche Fragen kann ich mitbringen?',
    'Alles, was dich beruflich oder persönlich als Führungskraft beschäftigt, vom Umgang mit Konflikten bis zur strategischen Ausrichtung.',
  ],
  [
    'Was bleibt vertraulich?',
    'Alle Mitglieder verpflichten sich zur Vertraulichkeit. Für die Weitergabe persönlicher oder betrieblicher Informationen ist eine ausdrückliche Vereinbarung nötig.',
  ],
  [
    'Was kostet die Teilnahme?',
    'Geplant sind 8.900 € pro Person für das erste Jahr im Founding Circle und künftig regulär 11.900 €. Preis, Steuern, Zahlungsplan und Reisekosten klären wir vor der Zusage.',
  ],
].map(([q, a]) => ({ q, a }));

export function programme(de: boolean) {
  const descriptions = [
    'Vertrauen macht ehrliche Gespräche möglich.',
    'Fünf andere Blickwinkel zeigen dir, was du allein übersehen könntest.',
    'Ihr teilt, was ihr ausprobiert habt und was daraus wurde.',
    'Gute Fragen kommen vor schnellen Antworten.',
    'Dein Circle unterstützt dich, fordert dich und fragt nach, wie es weiterging.',
  ];
  return {
    apply: de ? 'Platz anfragen' : 'Apply for a Circle',
    intro: de
      ? 'Sechs erfahrene Führungskräfte. Ein vertrauter Chair. Ein Jahr, um die wichtigsten Entscheidungen besser zu durchdenken.'
      : 'Six experienced decision-makers. One trusted Chair. One year to think better about the decisions that matter most.',
    facts: de
      ? ['Monate', 'Mitglieder', 'Deep Dives', '1:1 Coachings']
      : ['Months', 'Members', 'Deep Dives', '1:1 coaching sessions'],
    speed: SPEED_ITEMS.map((item, i) => ({ ...item, description: de ? descriptions[i] : item.description })),
    fit: de
      ? [
          'Deine Entscheidungen haben weitreichende Folgen.',
          'Über manche Fragen kannst du intern kaum sprechen.',
          'Du wünschst dir ehrlichen Widerspruch.',
          'Du teilst deine Erfahrung und kannst auch sagen „Ich weiss es nicht“.',
          'Du kannst rund sechs Stunden im Monat einplanen.',
        ]
      : FIT_CHECKLIST,
    included: de
      ? [
          '12 vierstündige Deep Dives, davon zwei zu deinen Fragen',
          '24 persönliche Coachings à 60 Minuten',
          'Derselbe Chair für das ganze Jahr',
          'Fünf sorgfältig ausgewählte Peers',
          'Bei Bedarf Fachleute aus dem ISA-Netzwerk',
          'Ausgewählte Lernangebote der ISA',
          'Austausch und gegenseitige Unterstützung in der Community',
          'Ein persönliches Treffen pro Jahr',
        ]
      : INCLUDED_ITEMS,
    faq: de ? germanFaq : FAQ_ITEMS,
    steps: de
      ? [
          [
            'Reflektieren',
            'Einzelcoaching',
            '60 Min.',
            'Du und dein Chair legen die Frage frei, die hinter der anstehenden Entscheidung steckt.',
          ],
          [
            'Erkunden',
            'Circle Deep Dive',
            '4 Std.',
            'Ein Mitglied bringt einen konkreten Fall mit. Ihr stellt Fragen, prüft Annahmen und teilt eure Erfahrungen.',
          ],
          [
            'Umsetzen',
            'Einzelcoaching',
            '60 Min.',
            'Mit deinem Chair entscheidest du, was du ausprobierst und woran du erkennst, ob es funktioniert.',
          ],
        ]
      : [
          [
            'Reflect',
            '1:1 coaching',
            '60 min',
            'Talk privately with your Chair. Clarify the decision in front of you and the assumptions behind it.',
          ],
          [
            'Explore',
            'Circle Deep Dive',
            '4 hours',
            'One member brings a real challenge. Together you ask questions, test assumptions and share what happened in similar situations.',
          ],
          [
            'Integrate',
            '1:1 coaching',
            '60 min',
            'Meet your Chair again. Decide what you’ll try, who you need to involve and how you’ll know if it worked.',
          ],
        ],
    cases: de
      ? [
          ['Wachstum', 'Wann braucht unser wachsendes Unternehmen eine weitere Führungsebene?'],
          [
            'Führung',
            'Wie gebe ich Verantwortung ab, ohne meinem Team bei der ersten Schwierigkeit wieder dazwischenzufunken?',
          ],
          ['KI', 'Welche Entscheidungen können wir an KI delegieren und wer trägt die Verantwortung?'],
          [
            'Strategie',
            'Sollen wir in einen neuen Markt gehen, obwohl unser Kerngeschäft noch Aufmerksamkeit braucht?',
          ],
          [
            'Konflikte',
            'Wie spreche ich einen Konflikt mit meiner Mitgründerin an, ohne Vertrauen zu verlieren?',
          ],
          ['Karriere', 'Will ich die Firma, die ich aufgebaut habe, selbst in die nächste Phase führen?'],
        ]
      : [
          ['Growth', 'How do we restructure our leadership team before growth outpaces our culture?'],
          [
            'Leadership',
            'How can I give my team more ownership without taking over the moment something goes wrong?',
          ],
          [
            'AI adoption',
            'Where would AI genuinely improve our work, and which decisions should stay with people?',
          ],
          ['Strategy', 'Should we enter a new market while our core business still needs attention?'],
          ['Conflict', 'How do I challenge my co-founder without damaging the trust we’ve built?'],
          ['Career direction', 'Do I want to lead the company I built through its next chapter?'],
        ],
    price: de ? '8.900 €' : '€8,900',
    future: de ? '11.900 €' : '€11,900',
  };
}
