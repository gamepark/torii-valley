import { getEnumValues, MaterialGameSetup } from '@gamepark/rules-api'
import { sample, shuffle } from 'es-toolkit'
import { Landscape, LandscapeTile, landscapeTileCount, landscapeTiles } from './material/LandscapeTile'
import { LocationType } from './material/LocationType'
import { MaterialType } from './material/MaterialType'
import { getObjectiveLandscape, objectiveCards } from './material/ObjectiveCard'
import { parchmentStacks } from './material/Parchment'
import { Wheel, wheelNotches } from './material/Wheel'
import { ToriiValleyOptions } from './ToriiValleyOptions'
import { ToriiValleyRules } from './ToriiValleyRules'
import { PlayerColor } from './PlayerColor'
import { RuleId } from './rules/RuleId'

/**
 * This class creates a new Game based on the game options (rulebook page 3, "Mise en place")
 */
export class ToriiValleySetup extends MaterialGameSetup<PlayerColor, MaterialType, LocationType, ToriiValleyOptions> {
  Rules = ToriiValleyRules

  setupMaterial(_options: ToriiValleyOptions) {
    this.setupCentre()
    this.setupParchments()
    this.setupPaintBoards()
    this.setupObjectives()
    this.setupLandscapeTiles()
  }

  /** Steps 1 and 2: the 2 wheels and the Paintbrush at the centre, the Seals nearby */
  setupCentre() {
    this.material(MaterialType.Wheel).createItems(getEnumValues(Wheel).map((wheel) => ({ id: wheel, location: { type: LocationType.WheelSpace, id: wheel } })))
    this.material(MaterialType.Paintbrush).createItem({ location: { type: LocationType.PaintbrushSpace } })
    this.material(MaterialType.Seal).createItems(getEnumValues(Landscape).map((landscape) => ({ id: landscape, location: { type: LocationType.SealSupply } })))
  }

  /** Step 3: the Parchments matching the player count, stacked with the highest value on top */
  setupParchments() {
    this.material(MaterialType.Parchment).createItems(parchmentStacks[this.players.length].map((value) => ({ id: value, location: { type: LocationType.ParchmentStack } })))
  }

  /** Step 4: each player gets the Paint board of their color */
  setupPaintBoards() {
    this.material(MaterialType.PaintBoard).createItems(this.players.map((player) => ({ id: player, location: { type: LocationType.PaintBoard, player } })))
  }

  /** Step 5: 1 random Objective card per Landscape. The other cards go back to the box. */
  setupObjectives() {
    this.material(MaterialType.ObjectiveCard).createItems(
      getEnumValues(Landscape).map((landscape) => ({
        id: sample(objectiveCards.filter((card) => getObjectiveLandscape(card) === landscape)),
        location: { type: LocationType.Objectives, id: landscape }
      }))
    )
  }

  /**
   * Steps 6 to 8: the Landscape tiles are shuffled in the bag, then drawn one by one to fill the notches of both wheels,
   * and one last tile goes to the centre of the large wheel.
   */
  setupLandscapeTiles() {
    const tiles = shuffle(landscapeTiles.flatMap((tile) => Array<LandscapeTile>(landscapeTileCount[tile]).fill(tile)))
    for (const wheel of getEnumValues(Wheel)) {
      for (let x = 0; x < wheelNotches[wheel]; x++) {
        this.material(MaterialType.LandscapeTile).createItem({ id: tiles.pop(), location: { type: LocationType.WheelNotch, id: wheel, x } })
      }
    }
    this.material(MaterialType.LandscapeTile).createItem({ id: tiles.pop(), location: { type: LocationType.WheelCenter } })
    this.material(MaterialType.LandscapeTile).createItems(tiles.map((id) => ({ id, location: { type: LocationType.Bag } })))
  }

  /** Step 9: the first player (the one who painted most recently) gets the starting token */
  start() {
    const firstPlayer = this.players[0]
    this.material(MaterialType.FirstPlayerToken).createItem({ location: { type: LocationType.FirstPlayerTokenSpace, player: firstPlayer } })
    this.startPlayerTurn(RuleId.TheFirstStep, firstPlayer)
  }
}
