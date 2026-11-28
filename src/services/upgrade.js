import { petByKey } from '../data/pets.js';
import { mutationByKey } from '../data/mutations.js';
import { findInventoryItem, removeInventoryItem, addPet } from '../store.js';

export function performUpgrade(userId, { stakeInventoryIds, targetPetKey, targetMutationKey }) {
  if (!Array.isArray(stakeInventoryIds) || stakeInventoryIds.length === 0) {
    return { ok: false, error: 'stakeInventoryIds is required' };
  }
  const targetPet = petByKey[targetPetKey];
  if (!targetPet) return { ok: false, error: 'Unknown target pet' };
  const targetMutation = targetMutationKey ? mutationByKey[targetMutationKey] : null;
  if (targetMutationKey && !targetMutation) return { ok: false, error: 'Unknown target mutation' };

  const targetValue = +(targetPet.basePrice * (targetMutation?.multiplier ?? 1)).toFixed(2);

  // Собираем петы, проверяем владение
  const stakeItems = [];
  for (const id of stakeInventoryIds) {
    const item = findInventoryItem(userId, id);
    if (!item) return { ok: false, error: `Inventory item ${id} not found` };
    stakeItems.push(item);
  }
  const stakeValue = +stakeItems.reduce((s, i) => s + i.price, 0).toFixed(2);
  if (stakeValue <= 0) return { ok: false, error: 'Stake value is zero' };

  const chance = Math.min(1, stakeValue / targetValue);
  const roll = Math.random();
  const success = roll < chance;

  // Списываем ставку
  for (const item of stakeItems) removeInventoryItem(userId, item.id);

  if (success) {
    const result = addPet(userId, targetPet.key, targetMutation?.key ?? null);
    return {
      ok: true, success: true,
      chance: +chance.toFixed(4), roll: +roll.toFixed(6),
      stakeValue, targetValue,
      stake: stakeItems.map(i => ({ id: i.id, petName: i.petName, price: i.price })),
      result: {
        petKey: result.petKey, petName: result.petName, image: result.image,
        mutationKey: result.mutationKey, mutationName: result.mutationName, price: result.price,
      },
    };
  }

  return {
    ok: true, success: false,
    chance: +chance.toFixed(4), roll: +roll.toFixed(6),
    stakeValue, targetValue,
    stake: stakeItems.map(i => ({ id: i.id, petName: i.petName, price: i.price })),
  };
}
