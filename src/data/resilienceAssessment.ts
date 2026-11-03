export type ResiliencePillarId = 'mind' | 'purpose' | 'action' | 'connection';

export type ResilienceDimensionId =
  | 'positiveAttitude'
  | 'reframing'
  | 'brainAgility'
  | 'moralCompass'
  | 'roleModels'
  | 'strengths'
  | 'courage'
  | 'activeCoping'
  | 'supportiveRelationships'
  | 'physicalWellbeing';

export interface ResilienceQuestion {
  id: string;
  statement: string;
  dimension: ResilienceDimensionId;
}

export interface ResilienceDimension {
  id: ResilienceDimensionId;
  name: string;
  pillar: ResiliencePillarId;
  description: string;
  resourceCopy: string;
  leverageCopy: string;
  accent: string;
}

export const resiliencePillars: Array<{
  id: ResiliencePillarId;
  name: string;
  question: string;
  accent: string;
}> = [
  {
    id: 'mind',
    name: 'Mind',
    question: 'How do I think when certainty disappears?',
    accent: '#21677a',
  },
  {
    id: 'purpose',
    name: 'Purpose',
    question: 'What keeps me grounded when everything moves?',
    accent: '#9a7530',
  },
  {
    id: 'action',
    name: 'Action',
    question: 'How do I move forward when I cannot know the outcome?',
    accent: '#b45c2d',
  },
  {
    id: 'connection',
    name: 'Connection',
    question: 'Who and what helps me sustain energy and perspective?',
    accent: '#397153',
  },
];

export const resilienceDimensions: ResilienceDimension[] = [
  {
    id: 'positiveAttitude',
    name: 'Positive Attitude',
    pillar: 'mind',
    description: 'Seeing possibility without denying reality.',
    resourceCopy: 'You appear able to hold possibility alongside difficulty and keep looking for constructive paths forward.',
    leverageCopy: 'Practice identifying what remains possible and within your influence when circumstances become difficult.',
    accent: '#225f82',
  },
  {
    id: 'reframing',
    name: 'Reframing',
    pillar: 'mind',
    description: 'Changing the frame to change what becomes possible.',
    resourceCopy: 'You appear able to step back from first interpretations and discover alternative ways of seeing a challenge.',
    leverageCopy: 'Separate facts from interpretation and ask for one credible alternative perspective before deciding.',
    accent: '#287587',
  },
  {
    id: 'brainAgility',
    name: 'Brain Agility',
    pillar: 'mind',
    description: 'Remaining curious enough to learn and adapt.',
    resourceCopy: 'Curiosity, reflection and willingness to update your thinking appear to be meaningful resources for you.',
    leverageCopy: 'Create regular reflection space and deliberately seek one perspective that challenges your current view.',
    accent: '#2d837d',
  },
  {
    id: 'moralCompass',
    name: 'Moral Compass',
    pillar: 'purpose',
    description: 'Knowing what guides you when the map disappears.',
    resourceCopy: 'Your values and sense of purpose appear to provide useful orientation when circumstances are unclear.',
    leverageCopy: 'Clarify the values you want your next difficult decision to represent, then make them visible in your priorities.',
    accent: '#617e43',
  },
  {
    id: 'roleModels',
    name: 'Role Models',
    pillar: 'purpose',
    description: 'Learning resilience through other people.',
    resourceCopy: 'You appear willing to learn from people whose experience expands your view of what is possible.',
    leverageCopy: 'Identify one person who models a capability you want to strengthen and ask how they navigate uncertainty.',
    accent: '#829049',
  },
  {
    id: 'strengths',
    name: 'Strengths',
    pillar: 'purpose',
    description: 'Knowing what you bring when things become difficult.',
    resourceCopy: 'You appear able to recognize and deliberately deploy the strengths you bring to demanding situations.',
    leverageCopy: 'Name the strengths you can rely on under pressure and notice where one may be underused or overused.',
    accent: '#a88634',
  },
  {
    id: 'courage',
    name: 'Courage',
    pillar: 'action',
    description: 'Moving before certainty arrives.',
    resourceCopy: 'You appear able to take thoughtful action despite uncertainty, discomfort or fear of failure.',
    leverageCopy: 'Choose one meaningful conversation or affordable experiment that you have been postponing and take the first step.',
    accent: '#b95e2f',
  },
  {
    id: 'activeCoping',
    name: 'Active Coping',
    pillar: 'action',
    description: 'Responding constructively instead of simply enduring.',
    resourceCopy: 'You appear able to recognize pressure and use constructive responses before it becomes unsustainable.',
    leverageCopy: 'Identify your earliest warning signs and activate one reliable recovery practice or source of support sooner.',
    accent: '#b47831',
  },
  {
    id: 'supportiveRelationships',
    name: 'Supportive Relationships',
    pillar: 'connection',
    description: 'Building relationships that support, challenge and expand us.',
    resourceCopy: 'Your relationships appear to provide meaningful support, honest challenge and access to wider perspectives.',
    leverageCopy: 'Strengthen one relationship that can offer support, challenge or a perspective outside your usual environment.',
    accent: '#4d7e55',
  },
  {
    id: 'physicalWellbeing',
    name: 'Physical Wellbeing',
    pillar: 'connection',
    description: 'Protecting the human system behind performance.',
    resourceCopy: 'You appear attentive to the relationship between recovery, energy and the quality of your thinking.',
    leverageCopy: 'Protect one small, repeatable recovery practice and notice how energy affects your decisions and emotions.',
    accent: '#397359',
  },
];

export const resilienceResponseOptions = [
  { value: 1, label: 'Rarely true for me' },
  { value: 2, label: 'Occasionally true for me' },
  { value: 3, label: 'Sometimes true for me' },
  { value: 4, label: 'Often true for me' },
  { value: 5, label: 'Consistently true for me' },
];

export const resilienceQuestions: ResilienceQuestion[] = [
  { id: 'PA1', dimension: 'positiveAttitude', statement: 'When circumstances become difficult, I can still identify possibilities worth pursuing.' },
  { id: 'PA2', dimension: 'positiveAttitude', statement: 'Setbacks rarely stop me from believing that progress is possible.' },
  { id: 'PA3', dimension: 'positiveAttitude', statement: 'When plans fail, I can acknowledge disappointment without losing sight of what might happen next.' },
  { id: 'PA4', dimension: 'positiveAttitude', statement: 'In uncertain situations, I intentionally direct some of my attention toward opportunities rather than only toward risks.' },

  { id: 'RF1', dimension: 'reframing', statement: 'When I feel stuck, I can step back and view the situation from another perspective.' },
  { id: 'RF2', dimension: 'reframing', statement: 'I regularly question the assumptions behind my first interpretation of a problem.' },
  { id: 'RF3', dimension: 'reframing', statement: 'After a setback, I can separate what actually happened from the story I am telling myself about it.' },
  { id: 'RF4', dimension: 'reframing', statement: 'I can turn frustrating situations into useful questions, experiments or learning opportunities.' },

  { id: 'BA1', dimension: 'brainAgility', statement: 'I actively seek information that could challenge what I currently believe.' },
  { id: 'BA2', dimension: 'brainAgility', statement: 'I am comfortable saying, “I don’t know yet.”' },
  { id: 'BA3', dimension: 'brainAgility', statement: 'I regularly create space to reflect on what recent experiences have taught me.' },
  { id: 'BA4', dimension: 'brainAgility', statement: 'When new evidence contradicts my assumptions, I can change my mind without experiencing it as failure.' },

  { id: 'MC1', dimension: 'moralCompass', statement: 'I have a clear understanding of the values that guide my decisions.' },
  { id: 'MC2', dimension: 'moralCompass', statement: 'Under pressure, I can distinguish between what is merely urgent and what is genuinely important.' },
  { id: 'MC3', dimension: 'moralCompass', statement: 'I am willing to protect important principles even when compromising them would be easier.' },
  { id: 'MC4', dimension: 'moralCompass', statement: 'When there is no obvious right answer, my sense of purpose helps me decide what to do.' },

  { id: 'RM1', dimension: 'roleModels', statement: 'I can name people whose way of handling adversity genuinely inspires me.' },
  { id: 'RM2', dimension: 'roleModels', statement: 'I actively observe how people I respect navigate uncertainty, setbacks or difficult decisions.' },
  { id: 'RM3', dimension: 'roleModels', statement: 'When facing a challenge, I am willing to learn from someone who has navigated something similar.' },
  { id: 'RM4', dimension: 'roleModels', statement: 'I intentionally seek perspectives from people whose experience or thinking differs from mine.' },

  { id: 'ST1', dimension: 'strengths', statement: 'I can clearly name the strengths I bring to difficult or uncertain situations.' },
  { id: 'ST2', dimension: 'strengths', statement: 'Under pressure, I deliberately use my strengths rather than focusing only on weaknesses.' },
  { id: 'ST3', dimension: 'strengths', statement: 'I understand when one of my strengths is being overused and becoming counterproductive.' },
  { id: 'ST4', dimension: 'strengths', statement: 'I create opportunities to contribute in ways that allow me to do more of what I do exceptionally well.' },

  { id: 'CO1', dimension: 'courage', statement: 'I can take meaningful action even when I am uncertain about the outcome.' },
  { id: 'CO2', dimension: 'courage', statement: 'I am willing to voice an unfinished idea when I believe it could create value.' },
  { id: 'CO3', dimension: 'courage', statement: 'I address difficult conversations rather than repeatedly postponing them.' },
  { id: 'CO4', dimension: 'courage', statement: 'Fear of failure rarely prevents me from running a thoughtful experiment.' },

  { id: 'AC1', dimension: 'activeCoping', statement: 'I recognize my early warning signs when pressure is becoming excessive.' },
  { id: 'AC2', dimension: 'activeCoping', statement: 'I have specific practices that reliably help me recover after demanding periods.' },
  { id: 'AC3', dimension: 'activeCoping', statement: 'When overwhelmed, I can identify a constructive next step rather than remaining stuck.' },
  { id: 'AC4', dimension: 'activeCoping', statement: 'I can set boundaries or ask for support before pressure becomes unsustainable.' },

  { id: 'SR1', dimension: 'supportiveRelationships', statement: 'I have people with whom I can speak honestly when things are difficult.' },
  { id: 'SR2', dimension: 'supportiveRelationships', statement: 'I have people who challenge my assumptions rather than simply agreeing with me.' },
  { id: 'SR3', dimension: 'supportiveRelationships', statement: 'I actively invest in relationships before I need something from them.' },
  { id: 'SR4', dimension: 'supportiveRelationships', statement: 'My network exposes me to perspectives, disciplines or worlds beyond my usual environment.' },

  { id: 'PW1', dimension: 'physicalWellbeing', statement: 'I usually protect enough recovery time to maintain my energy during demanding periods.' },
  { id: 'PW2', dimension: 'physicalWellbeing', statement: 'I pay attention to how sleep, movement and physical wellbeing affect the quality of my thinking.' },
  { id: 'PW3', dimension: 'physicalWellbeing', statement: 'I notice when fatigue is affecting my decisions, emotions or creativity.' },
  { id: 'PW4', dimension: 'physicalWellbeing', statement: 'I allow myself to recover without automatically interpreting recovery as lost productivity.' },
];

