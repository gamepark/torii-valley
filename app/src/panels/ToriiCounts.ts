import { getTorii } from '@gamepark/torii-valley/material/LandscapeTile';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { TORII_COLOR, TORII_COLORS } from '@gamepark/torii-valley/material/ToriiColor';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { ToriiValleyRules } from '@gamepark/torii-valley/ToriiValleyRules';

/** The Torii of the tiles on the board of a player, by color */
export const toriiCounts = (rules: ToriiValleyRules, player: PLAYER_COLOR): Record<TORII_COLOR, number> => {
  const counts = Object.fromEntries(TORII_COLORS.map((color) => [color, 0])) as Record<TORII_COLOR, number>;
  for (const tile of rules.material(MATERIAL_TYPE.LANDSCAPE_TILE).player(player).getItems()) {
    const torii = getTorii(tile.id);
    if (torii) counts[torii]++;
  }
  return counts;
};
