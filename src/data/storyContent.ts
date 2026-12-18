export interface ThankYouNote {
  id: number;
  label: string;
  message: string;
  tiltClass: string;
  cardBg: string;
  cardBorder: string;
  tapeColor: string;
  accentColor: string;
}

export const CHAPTERS = [
  { id: 1, title: 'Gift Cover' },
  { id: 2, title: 'Our Memory' },
  { id: 3, title: 'Thank You' },
  { id: 4, title: 'Diary Note' },
  { id: 5, title: 'Your Letter' },
  { id: 6, title: 'One Last Thing' },
] as const;

export const THANK_YOU_NOTES: ThankYouNote[] = [
  {
    id: 1,
    label: 'Note 01',
    message: 'Thank you for those chocolates.',
    tiltClass: 'sm:-rotate-[0.7deg]',
    cardBg: '#FDF3F8',
    cardBorder: '#EBC9DA',
    tapeColor: 'rgba(168, 45, 114, 0.25)',
    accentColor: '#A82D72',
  },
  {
    id: 2,
    label: 'Note 02',
    message: 'Thank you for motivating me when I needed it.',
    tiltClass: 'sm:rotate-[0.6deg]',
    cardBg: '#F4F2FC',
    cardBorder: '#D5CCEE',
    tapeColor: 'rgba(118, 95, 166, 0.28)',
    accentColor: '#6D54A3',
  },
  {
    id: 3,
    label: 'Note 03',
    message: 'Thank you for believing in me.',
    tiltClass: 'sm:-rotate-[0.4deg]',
    cardBg: '#F1F6FC',
    cardBorder: '#C8DAF0',
    tapeColor: 'rgba(82, 123, 184, 0.26)',
    accentColor: '#4169A6',
  },
  {
    id: 4,
    label: 'Note 04',
    message: 'Thank you for guiding me whenever I need direction.',
    tiltClass: 'sm:rotate-[0.7deg]',
    cardBg: '#FEF7EE',
    cardBorder: '#EED8BA',
    tapeColor: 'rgba(217, 155, 38, 0.26)',
    accentColor: '#9E6A14',
  },
  {
    id: 5,
    label: 'Note 05',
    message: 'Thank you for encouraging me to do better.',
    tiltClass: 'sm:-rotate-[0.5deg]',
    cardBg: '#FDF2F2',
    cardBorder: '#EDC9C9',
    tapeColor: 'rgba(200, 40, 41, 0.24)',
    accentColor: '#B82829',
  },
  {
    id: 6,
    label: 'Note 06',
    message: 'Thank you for being someone who makes difficult days feel a little easier.',
    tiltClass: 'sm:rotate-[0.5deg]',
    cardBg: '#F1F8F4',
    cardBorder: '#C5E1D1',
    tapeColor: 'rgba(66, 138, 97, 0.25)',
    accentColor: '#357350',
  },
  {
    id: 7,
    label: 'Note 07',
    message:
      'Thank you for all those little things that you might not even realise matter so much.',
    tiltClass: 'sm:-rotate-[0.3deg]',
    cardBg: '#F7F2FA',
    cardBorder: '#DECBE9',
    tapeColor: 'rgba(142, 58, 133, 0.25)',
    accentColor: '#7D3276',
  },
];

export const STORY_PARAGRAPHS: string[] = [
  "Sometimes, we don't realise how much a person's words can influence us.",
  "There have been moments when I wasn't feeling my best, when things were confusing, or when I needed a little motivation.",
  'And somehow, you were there to guide me, encourage me and remind me to keep doing better.',
  "I don't know whether you realise how much that means to me, but I genuinely appreciate it.",
  'Thank you for being a part of my journey.',
];

export const LETTER_PARAGRAPHS: string[] = [
  'I wanted to write this properly because some things deserve more than a quick text or a passing thank you.',
  'Having a friend like you in my life is something I genuinely value. In a world where everyone is constantly rushing, you take the time to listen, to care, and to show up with honesty and warmth.',
  'Whenever I have felt uncertain or low, your encouragement has mattered more than you probably know. You never just tell me what is easy to hear — you guide me gently, push me to think clearer, and remind me to keep striving to become better.',
  'Even the smallest gestures from you carry a lot of meaning. Those chocolates you gave me might have seemed like a simple, everyday moment, yet keeping those wrappers and turning them into a page in my diary felt completely natural — because good memories are worth holding onto.',
  'I am truly grateful for your friendship, your steady support, and the quiet confidence you bring into my life. Thank you for always cheering me on and for being the kind of friend anyone would feel lucky to have.',
];
