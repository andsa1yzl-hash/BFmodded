export const mutations = [
  { key: 'gold',      name: 'Gold',      multiplier: 2 },
  { key: 'diamond',   name: 'Diamond',   multiplier: 3 },
  { key: 'rainbow',   name: 'Rainbow',   multiplier: 5 },
  { key: 'candy',     name: 'Candy',     multiplier: 1.5 },
  { key: 'lava',      name: 'Lava',      multiplier: 4 },
  { key: 'galaxy',    name: 'Galaxy',    multiplier: 6 },
  { key: 'bloodrot',  name: 'Bloodrot',  multiplier: 2.5 },
  { key: 'crystal',   name: 'Crystal',   multiplier: 3.5 },
  { key: 'cursed',    name: 'Cursed',    multiplier: 4.5 },
  { key: 'cyber',     name: 'Cyber',     multiplier: 5.5 },
  { key: 'divine',    name: 'Divine',    multiplier: 7 },
  { key: 'eclipse',   name: 'Eclipse',   multiplier: 8 },
  { key: 'phantom',   name: 'Phantom',   multiplier: 6.5 },
  { key: 'radioactive', name: 'Radioactive', multiplier: 7.5 },
  { key: 'yinyang',   name: 'YinYang',   multiplier: 9 },
];

export const mutationByKey = Object.fromEntries(mutations.map(m => [m.key, m]));
