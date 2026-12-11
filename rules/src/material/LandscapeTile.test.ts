import { describe, expect, it } from 'vitest';
import { LANDSCAPE } from './Landscape';
import { getLandscape, getTorii, hasBrush, LANDSCAPE_TILE, LANDSCAPE_TILE_COUNT, LANDSCAPE_TILES } from './LandscapeTile';
import { TORII_COLOR } from './ToriiColor';

describe('Landscape tiles', () => {
  it('count 108 tiles, 24 per landscape except 12 Villages', () => {
    const count = (landscape?: LANDSCAPE) =>
      LANDSCAPE_TILES.filter((tile) => landscape === undefined || getLandscape(tile) === landscape).reduce((sum, tile) => sum + LANDSCAPE_TILE_COUNT[tile], 0);
    expect(count()).toBe(108);
    expect(count(LANDSCAPE.VILLAGE)).toBe(12);
    for (const landscape of [LANDSCAPE.MOUNTAIN, LANDSCAPE.BAMBOO, LANDSCAPE.WATER, LANDSCAPE.CHERRY]) expect(count(landscape)).toBe(24);
  });

  it('give 7 Torii of each color and 7 Brushes', () => {
    const count = (has: (tile: LANDSCAPE_TILE) => boolean) => LANDSCAPE_TILES.filter(has).reduce((sum, tile) => sum + LANDSCAPE_TILE_COUNT[tile], 0);
    for (const color of [TORII_COLOR.RED, TORII_COLOR.YELLOW, TORII_COLOR.GREEN, TORII_COLOR.BLUE, TORII_COLOR.PURPLE]) {
      expect(count((tile) => getTorii(tile) === color)).toBe(7);
    }
    expect(count(hasBrush)).toBe(7);
  });

  it('read the landscape, the Torii and the Brush from the id', () => {
    expect(getLandscape(LANDSCAPE_TILE.WATER_PURPLE_TORII)).toBe(LANDSCAPE.WATER);
    expect(getTorii(LANDSCAPE_TILE.WATER_PURPLE_TORII)).toBe(TORII_COLOR.PURPLE);
    expect(getTorii(LANDSCAPE_TILE.MOUNTAIN)).toBeUndefined();
    expect(getTorii(LANDSCAPE_TILE.BAMBOO_BRUSH)).toBeUndefined();
    expect(hasBrush(LANDSCAPE_TILE.BAMBOO_BRUSH)).toBe(true);
    expect(hasBrush(LANDSCAPE_TILE.BAMBOO_GREEN_TORII)).toBe(false);
  });
});
