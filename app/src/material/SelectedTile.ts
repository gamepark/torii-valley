import { MaterialContext } from '@gamepark/react-game';
import { isMoveItemType, MaterialMove, MoveItem } from '@gamepark/rules-api';
import { LOCATION_TYPE } from '@gamepark/torii-valley/material/LocationType';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';

type Context = MaterialContext<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>;
type TileMove = MoveItem<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>;

/** The legal moves of the player that move a given Landscape tile */
export const getTileMoves = (context: Context, tileIndex: number): TileMove[] =>
  context.player === undefined
    ? []
    : context.rules
        .getLegalMoves(context.player)
        .filter((move: MaterialMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>): move is TileMove => isMoveItemType(MATERIAL_TYPE.LANDSCAPE_TILE)(move))
        .filter((move) => move.itemIndex === tileIndex);

/**
 * The legal moves of the tile the player selected with a click (select, then click a target): the targets are
 * then shown and clickable. Only a tile that still has a move counts, so a tile placed while selected is ignored.
 */
export const getSelectedTileMoves = (context: Context): TileMove[] =>
  context.rules
    .material(MATERIAL_TYPE.LANDSCAPE_TILE)
    .selected()
    .getIndexes()
    .flatMap((index) => getTileMoves(context, index));

/** The locations of a given type where the tile selected with a click can go */
export const getSelectedTileTargets = (context: Context, type: LOCATION_TYPE) =>
  getSelectedTileMoves(context)
    .map((move) => move.location)
    .filter((location) => location.type === type);

/**
 * With the Water Seal, the move that swaps the selected tile with another tile of its wheel. That tile covers its own
 * notch, so the click lands on the tile rather than on the target below it: the tile plays the swap itself.
 */
export const getSwapWithSelectedTile = (context: Context, tileIndex: number) => {
  const { location } = context.rules.material(MATERIAL_TYPE.LANDSCAPE_TILE).getItem(tileIndex);
  return getSelectedTileMoves(context).find(
    (move) => move.location.type === LOCATION_TYPE.WHEEL_NOTCH && move.location.id === location.id && move.location.x === location.x
  );
};
