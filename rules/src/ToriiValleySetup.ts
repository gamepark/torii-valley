import { getEnumValues, MaterialGameSetup } from '@gamepark/rules-api';
import { sample, shuffle } from 'es-toolkit';
import { LANDSCAPE } from './material/Landscape';
import { LANDSCAPE_TILE, LANDSCAPE_TILE_COUNT, LANDSCAPE_TILES } from './material/LandscapeTile';
import { LOCATION_TYPE } from './material/LocationType';
import { MATERIAL_TYPE } from './material/MaterialType';
import { getObjectiveLandscape, OBJECTIVE_CARDS } from './material/ObjectiveCard';
import { getParchmentStack } from './material/Parchment';
import { WHEEL, WHEEL_NOTCHES } from './material/Wheel';
import { ToriiValleyOptions } from './ToriiValleyOptions';
import { ToriiValleyRules } from './ToriiValleyRules';
import { PLAYER_COLOR } from './PlayerColor';
import { RULE_ID } from './rules/RuleId';

/**
 * This class creates a new Game based on the game options (rulebook page 3, "Mise en place")
 */
export class ToriiValleySetup extends MaterialGameSetup<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, ToriiValleyOptions> {
  public Rules = ToriiValleyRules;

  public setupMaterial(_options: ToriiValleyOptions) {
    this._setupCentre();
    this._setupParchments();
    this._setupPaintBoards();
    this._setupObjectives();
    this._setupLandscapeTiles();
  }

  /** Steps 1 and 2: the 2 wheels and the Paintbrush at the centre, the Seals nearby */
  private _setupCentre() {
    this.material(MATERIAL_TYPE.WHEEL).createItems(
      getEnumValues(WHEEL).map((wheel) => ({ id: wheel, location: { type: LOCATION_TYPE.WHEEL_SPACE, id: wheel } }))
    );
    this.material(MATERIAL_TYPE.PAINTBRUSH).createItem({ location: { type: LOCATION_TYPE.PAINTBRUSH_SPACE } });
    this.material(MATERIAL_TYPE.SEAL).createItems(
      getEnumValues(LANDSCAPE).map((landscape) => ({ id: landscape, location: { type: LOCATION_TYPE.SEAL_SUPPLY } }))
    );
  }

  /** Step 3: the Parchments matching the player count, stacked with the highest value on top */
  private _setupParchments() {
    this.material(MATERIAL_TYPE.PARCHMENT).createItems(
      getParchmentStack(this.players.length).map((value) => ({ id: value, location: { type: LOCATION_TYPE.PARCHMENT_STACK } }))
    );
  }

  /** Step 4: each player gets the Paint board of their color */
  private _setupPaintBoards() {
    this.material(MATERIAL_TYPE.PAINT_BOARD).createItems(this.players.map((player) => ({ id: player, location: { type: LOCATION_TYPE.PAINT_BOARD, player } })));
  }

  /** Step 5: 1 random Objective card per Landscape. The other cards go back to the box. */
  private _setupObjectives() {
    this.material(MATERIAL_TYPE.OBJECTIVE_CARD).createItems(
      getEnumValues(LANDSCAPE).map((landscape) => ({
        id: sample(OBJECTIVE_CARDS.filter((card) => getObjectiveLandscape(card) === landscape)),
        location: { type: LOCATION_TYPE.OBJECTIVES, id: landscape }
      }))
    );
  }

  /**
   * Steps 6 to 8: the Landscape tiles are shuffled in the bag, then drawn one by one to fill the notches of both wheels,
   * and one last tile goes to the centre of the large wheel.
   */
  private _setupLandscapeTiles() {
    const tiles = shuffle(LANDSCAPE_TILES.flatMap((tile) => Array<LANDSCAPE_TILE>(LANDSCAPE_TILE_COUNT[tile]).fill(tile)));
    for (const wheel of getEnumValues(WHEEL)) {
      for (let x = 0; x < WHEEL_NOTCHES[wheel]; x++) {
        this.material(MATERIAL_TYPE.LANDSCAPE_TILE).createItem({ id: tiles.pop(), location: { type: LOCATION_TYPE.WHEEL_NOTCH, id: wheel, x } });
      }
    }
    this.material(MATERIAL_TYPE.LANDSCAPE_TILE).createItem({ id: tiles.pop(), location: { type: LOCATION_TYPE.WHEEL_CENTER } });
    this.material(MATERIAL_TYPE.LANDSCAPE_TILE).createItems(tiles.map((id) => ({ id, location: { type: LOCATION_TYPE.BAG } })));
  }

  /** Step 9: the first player (the one who painted most recently) gets the starting token */
  public start() {
    const firstPlayer = this.players[0];
    this.material(MATERIAL_TYPE.FIRST_PLAYER_TOKEN).createItem({ location: { type: LOCATION_TYPE.FIRST_PLAYER_TOKEN_SPACE, player: firstPlayer } });
    this.startPlayerTurn(RULE_ID.THE_FIRST_STEP, firstPlayer);
  }
}
