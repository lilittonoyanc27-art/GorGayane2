export interface OrdinalTheory {
  ordinal: string;
  number: number;
  translation: string;
}

export interface OrdinalQuestion {
  id: string;
  prompt: string;
  choices: string[];
  target: string;
  translation: string;
  image: string;
}

export const GOR_AVATAR = 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop';
export const GAYANE_AVATAR = 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop';
export const GIFT_IMAGE = 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=800&auto=format&fit=crop';
export const TENNIS_COURT = 'https://images.unsplash.com/photo-1622279457486-62dcc4a4bd13?q=80&w=1200&auto=format&fit=crop';

export const ORDINAL_THEORY: OrdinalTheory[] = [
  { ordinal: 'Primero', number: 1, translation: 'Առաջին' },
  { ordinal: 'Segundo', number: 2, translation: 'Երկրորդ' },
  { ordinal: 'Tercero', number: 3, translation: 'Երրորդ' },
  { ordinal: 'Cuarto', number: 4, translation: 'Չորրորդ' },
  { ordinal: 'Quinto', number: 5, translation: 'Հինգերորդ' },
  { ordinal: 'Sexto', number: 6, translation: 'Վեցերորդ' },
  { ordinal: 'Séptimo', number: 7, translation: 'Յոթերորդ' },
  { ordinal: 'Octavo', number: 8, translation: 'Ութերորդ' },
  { ordinal: 'Noveno', number: 9, translation: 'Իններորդ' },
  { ordinal: 'Décimo', number: 10, translation: 'Տասներորդ' }
];

export const ORDINAL_QUESTIONS: OrdinalQuestion[] = [
  {
    id: '1',
    prompt: 'El ___ (1º) set.',
    choices: ['primer', 'primero', 'primera'],
    target: 'primer',
    translation: 'Առաջին սեթը:',
    image: 'https://images.unsplash.com/photo-1595435066359-e1ae67a1c068?q=80&w=400'
  },
  {
    id: '2',
    prompt: 'La ___ (3ª) raqueta.',
    choices: ['tercero', 'tercera', 'tercer'],
    target: 'tercera',
    translation: 'Երրորդ ռակետը:',
    image: 'https://images.unsplash.com/photo-1617083281297-af33e63ae892?q=80&w=400'
  }
, {
    id: '3',
    prompt: 'El ___ (2º) saque.',
    choices: ['segundo', 'segunda', 'segundoa'],
    target: 'segundo',
    translation: 'Երկրորդ մատուցումը:',
    image: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?q=80&w=400'
  },
  {
    id: '4',
    prompt: 'La ___ (1ª) victoria.',
    choices: ['primer', 'primera', 'primero'],
    target: 'primera',
    translation: 'Առաջին հաղթանակը:',
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=400'
  },
  {
    id: '5',
    prompt: 'El ___ (3º) partido.',
    choices: ['tercero', 'tercer', 'tercera'],
    target: 'tercer',
    translation: 'Երրորդ խաղը:',
    image: 'https://images.unsplash.com/photo-1464994123763-d17882895567?q=80&w=400'
  },
  {
    id: '6',
    prompt: 'El ___ (4º) jugador.',
    choices: ['cuarto', 'cuarta', 'cuatro'],
    target: 'cuarto',
    translation: 'Չորրորդ խաղացողը:',
    image: 'https://images.unsplash.com/photo-1622279457486-62dcc4a4bd13?q=80&w=400'
  },
  {
    id: '7',
    prompt: 'La ___ (5ª) pelota.',
    choices: ['quinto', 'quinta', 'cinco'],
    target: 'quinta',
    translation: 'Հինգերորդ գնդակը:',
    image: 'https://images.unsplash.com/photo-1595435066359-e1ae67a1c068?q=80&w=400'
  },
  {
    id: '8',
    prompt: 'El ___ (6º) torneo.',
    choices: ['sexto', 'sexta', 'seis'],
    target: 'sexto',
    translation: 'Վեցերորդ մրցաշարը:',
    image: 'https://images.unsplash.com/photo-1591504951158-99d54e74a1b9?q=80&w=400'
  },
  {
    id: '9',
    prompt: 'La ___ (7ª) línea.',
    choices: ['séptimo', 'séptima', 'siete'],
    target: 'séptima',
    translation: 'Յոթերորդ գիծը:',
    image: 'https://images.unsplash.com/photo-1579758629938-03607ccdbaba?q=80&w=400'
  },
  {
    id: '10',
    prompt: 'El ___ (8º) campeón.',
    choices: ['octavo', 'octava', 'ocho'],
    target: 'octavo',
    translation: 'Ութերորդ չեմպիոնը:',
    image: 'https://images.unsplash.com/photo-1526676037777-05a232554f77?q=80&w=400'
  },
  {
    id: '11',
    prompt: 'La ___ (9ª) raqueta.',
    choices: ['noveno', 'novena', 'nueve'],
    target: 'novena',
    translation: 'Իններորդ ռակետը:',
    image: 'https://images.unsplash.com/photo-1471174617910-3e9c04f58ff5?q=80&w=400'
  },
  {
    id: '12',
    prompt: 'El ___ (10º) punto.',
    choices: ['décimo', 'décima', 'diez'],
    target: 'décimo',
    translation: 'Տասներորդ միավորը:',
    image: 'https://images.unsplash.com/photo-1595435066359-e1ae67a1c068?q=80&w=400'
  },
  {
    id: '13',
    prompt: 'En el ___ (2º) court.',
    choices: ['segunda', 'segundo', 'dos'],
    target: 'segundo',
    translation: 'Երկրորդ կորտում:',
    image: 'https://images.unsplash.com/photo-1622279457486-62dcc4a4bd13?q=80&w=400'
  },
  {
    id: '14',
    prompt: 'Mi ___ (1º) trofeo.',
    choices: ['primero', 'primer', 'primera'],
    target: 'primer',
    translation: 'Իմ առաջին գավաթը:',
    image: 'https://images.unsplash.com/photo-1579758629938-03607ccdbaba?q=80&w=400'
  },
  {
    id: '15',
    prompt: 'La ___ (4ª) red.',
    choices: ['cuarto', 'cuarta', 'cuatro'],
    target: 'cuarta',
    translation: 'Չորրորդ ցանցը:',
    image: 'https://images.unsplash.com/photo-1471174617910-3e9c04f58ff5?q=80&w=400'
  },
  {
    id: '16',
    prompt: 'El ___ (5º) árbitro.',
    choices: ['quinto', 'quinta', 'cinco'],
    target: 'quinto',
    translation: 'Հինգերորդ մրցավարը:',
    image: 'https://images.unsplash.com/photo-1471174617910-3e9c04f58ff5?q=80&w=400'
  },
  {
    id: '17',
    prompt: 'La ___ (8ª) final.',
    choices: ['octavo', 'octava', 'ocho'],
    target: 'octava',
    translation: 'Ութերորդ եզրափակիչը:',
    image: 'https://images.unsplash.com/photo-1591504951158-99d54e74a1b9?q=80&w=400'
  },
  {
    id: '18',
    prompt: 'El ___ (9º) banco.',
    choices: ['novena', 'noveno', 'nueve'],
    target: 'noveno',
    translation: 'Իններորդ նստարանը:',
    image: 'https://images.unsplash.com/photo-1474487059417-781bd43a2955?q=80&w=400'
  },
  {
    id: '19',
    prompt: 'Su ___ (3º) mundial.',
    choices: ['tercero', 'tercer', 'tercera'],
    target: 'tercer',
    translation: 'Նրանց երրորդ աշխարհի առաջնությունը:',
    image: 'https://images.unsplash.com/photo-1464994123763-d17882895567?q=80&w=400'
  },
  {
    id: '20',
    prompt: 'La ___ (10ª) copa.',
    choices: ['décimo', 'décima', 'diez'],
    target: 'décima',
    translation: 'Տասներորդ գավաթը:',
    image: 'https://images.unsplash.com/photo-1591504951158-99d54e74a1b9?q=80&w=400'
  }
];
