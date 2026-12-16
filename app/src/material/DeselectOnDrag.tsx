import { useDndMonitor } from '@dnd-kit/core';
import { usePlay, useRules } from '@gamepark/react-game';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { ToriiValleyRules } from '@gamepark/torii-valley/ToriiValleyRules';

/**
 * A drag replaces the click selection: the tile selected before is deselected, so that it does not light up again on a
 * later turn (Game Park convention: deselect when a drag starts).
 */
export const DeselectOnDrag = () => {
  const rules = useRules<ToriiValleyRules>();
  const play = usePlay();
  useDndMonitor({
    onDragStart: () => {
      for (const move of rules?.material(MATERIAL_TYPE.LANDSCAPE_TILE).selected().unselectItems() ?? []) play(move, { local: true });
    }
  });
  return null;
};
