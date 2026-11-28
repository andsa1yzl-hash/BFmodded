import { caseByKey } from '../data/cases.js';
import { petByKey } from '../data/pets.js';
import { mutationByKey } from '../data/mutations.js';
import { addPet, spendBalance } from '../store.js';

function pickWeighted(items) {
  const total = items.reduce((s, i) => s + i.weight, 0);
  let r = Math.random() * total;
  for (const it of items) {
    if (r < it.weight) return it;
    r -= it.weight;
  }
  return items[items.length - 1];
}

export function openCase(userId, caseKey) {
  const c = caseByKey[caseKey];
  if (!c) throw new Error('Case not found');

  if (!spendBalance(userId, c.price)) {
    return { ok: false, error: 'Not enough balance', price: c.price };
  }

  const picked = pickWeighted(c.items);
  const pet = petByKey[picked.petKey];
  const mutation = picked.mutationKey ? mutationByKey[picked.mutationKey] : null;
  const item = addPet(userId, picked.petKey, picked.mutationKey);

  return {
    ok: true,
    case: { key: c.key, name: c.name, price: c.price },
    drop: {
      petKey: pet.key,
      petName: pet.name,
      image: pet.image,
      mutationKey: mutation?.key ?? null,
      mutationName: mutation?.name ?? null,
      price: item.price,
    },
  };
}

export function caseChances(caseKey) {
  const c = caseByKey[caseKey];
  if (!c) return null;
  const total = c.items.reduce((s, i) => s + i.weight, 0);
  return c.items.map(i => {
    const pet = petByKey[i.petKey];
    const mutation = i.mutationKey ? mutationByKey[i.mutationKey] : null;
    return {
      petKey: pet.key,
      petName: pet.name,
      image: pet.image,
      mutationKey: mutation?.key ?? null,
      mutationName: mutation?.name ?? null,
      chance: +(i.weight / total * 100).toFixed(4),
    };
  });
}
