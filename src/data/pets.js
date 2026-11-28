export const pets = [
  { key: 'noobini-pizzanini',   name: 'Noobini Pizzanini',   image: 'images/noobini-pizzanini.webp',   basePrice: 10,    rarity: 'common' },
  { key: 'strawberry-elephant', name: 'Strawberry Elephant', image: 'images/strawberry-elephant.webp', basePrice: 50,    rarity: 'uncommon' },
  { key: 'cash-or-card',        name: 'Cash or Card',        image: 'images/cash-or-card.webp',        basePrice: 120,   rarity: 'rare' },
  { key: 'john-pork',           name: 'John Pork',           image: 'images/john-pork.webp',           basePrice: 200,   rarity: 'rare' },
  { key: 'meowl',               name: 'Meowl',               image: 'images/meowl.webp',               basePrice: 350,   rarity: 'epic' },
  { key: 'love-love-bear',      name: 'Love Love Bear',      image: 'images/love-love-bear.webp',      basePrice: 500,   rarity: 'epic' },
  { key: 'la-casa-boo',         name: 'La Casa Boo',         image: 'images/la-casa-boo.webp',         basePrice: 750,   rarity: 'legendary' },
  { key: 'skibidi-toilet',      name: 'Skibidi Toilet',      image: 'images/skibidi-toilet.webp',      basePrice: 1000,  rarity: 'legendary' },
  { key: 'garama-and-madung',   name: 'Garama and Madung',   image: 'images/garama-and-madung.webp',   basePrice: 1500,  rarity: 'legendary' },
  { key: 'hydra-dragon',        name: 'Hydra Dragon',        image: 'images/hydra-dragon.webp',        basePrice: 2500,  rarity: 'mythic' },
  { key: 'dragon-canneloni',    name: 'Dragon Canneloni',    image: 'images/dragon-canneloni.webp',    basePrice: 4000,  rarity: 'mythic' },
  { key: 'kraken',              name: 'Kraken',              image: 'images/kraken.webp',              basePrice: 6000,  rarity: 'mythic' },
  { key: 'la-supreme-combinasion', name: 'La Supreme Combinasion', image: 'images/la-supreme-combinasion.webp', basePrice: 10000, rarity: 'secret' },
];

export const petByKey = Object.fromEntries(pets.map(p => [p.key, p]));
