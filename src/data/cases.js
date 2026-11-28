export const cases = [
  {
    key: 'starter',
    name: 'Стартовый кейс',
    image: 'images/starter-case.webp',
    price: 100,
    items: [
      { petKey: 'noobini-pizzanini',   mutationKey: null, weight: 55 },
      { petKey: 'strawberry-elephant', mutationKey: null, weight: 25 },
      { petKey: 'cash-or-card',        mutationKey: null, weight: 12 },
      { petKey: 'john-pork',           mutationKey: null, weight: 5 },
      { petKey: 'meowl',               mutationKey: null, weight: 2.5 },
      { petKey: 'love-love-bear',      mutationKey: 'gold', weight: 0.5 },
    ],
  },
  {
    key: 'mixed',
    name: 'Смешанный кейс',
    image: 'images/og-case.webp',
    price: 500,
    items: [
      { petKey: 'strawberry-elephant', mutationKey: null, weight: 40 },
      { petKey: 'cash-or-card',        mutationKey: null, weight: 25 },
      { petKey: 'john-pork',           mutationKey: null, weight: 15 },
      { petKey: 'meowl',               mutationKey: null, weight: 10 },
      { petKey: 'love-love-bear',      mutationKey: null, weight: 5 },
      { petKey: 'la-casa-boo',         mutationKey: null, weight: 3 },
      { petKey: 'skibidi-toilet',      mutationKey: null, weight: 1.5 },
      { petKey: 'garama-and-madung',   mutationKey: 'diamond', weight: 0.5 },
    ],
  },
  {
    key: 'dragon',
    name: 'Драконий кейс',
    image: 'images/dragon-canneloni-case.webp',
    price: 2000,
    items: [
      { petKey: 'meowl',               mutationKey: null, weight: 30 },
      { petKey: 'love-love-bear',      mutationKey: null, weight: 25 },
      { petKey: 'la-casa-boo',         mutationKey: null, weight: 20 },
      { petKey: 'skibidi-toilet',      mutationKey: null, weight: 12 },
      { petKey: 'garama-and-madung',   mutationKey: null, weight: 7 },
      { petKey: 'hydra-dragon',        mutationKey: null, weight: 4 },
      { petKey: 'dragon-canneloni',    mutationKey: null, weight: 1.5 },
      { petKey: 'kraken',              mutationKey: 'rainbow', weight: 0.4 },
      { petKey: 'la-supreme-combinasion', mutationKey: null, weight: 0.1 },
    ],
  },
];

export const caseByKey = Object.fromEntries(cases.map(c => [c.key, c]));
