import { css } from '@emotion/react';
import TARGET_SVG from '../images/tiles/target.svg';

/**
 * Vite inlines the small SVG as a data URL quoted with ' inside: Emotion writes url() with ' too, which would end the URL
 * early, so the quotes are escaped.
 */
const TARGET_SHAPE = TARGET_SVG.replace(/'/g, '%27');

/** The 2 lines of the outline of a tile that can be taken, in em (1 em is 1 cm on the table) */
const OUTLINE = { width: 0.07, bright: '#ffd21f', dark: '#3a2608' };

/** Four drop shadows shifted around the tile draw a line of their color that follows its fan shape */
const ring = (color: string) =>
  [`${OUTLINE.width}em 0`, `-${OUTLINE.width}em 0`, `0 ${OUTLINE.width}em`, `0 -${OUTLINE.width}em`]
    .map((offset) => `drop-shadow(${offset} 0 ${color})`)
    .join(' ');

/**
 * A tile the player can take is outlined along its fan shape: a bright line inside a dark one, so that it reads on any
 * image and does not rely on a glow alone (accessibility).
 */
export const AVAILABLE_TILE_CSS = css`
  filter: ${ring(OUTLINE.bright)} ${ring(OUTLINE.dark)};
`;

/** The selected tile glows around its outline */
export const SELECTED_TILE_CSS = css`
  filter: ${ring(OUTLINE.bright)} ${ring(OUTLINE.dark)} drop-shadow(0 0 0.3em gold) drop-shadow(0 0 0.15em gold);
`;

/** Where a tile can go: the silhouette of a tile, filled and outlined, in place of the rectangle of the location */
export const TILE_TARGET_CSS = css`
  background: url('${TARGET_SHAPE}') center / 100% 100% no-repeat;
  cursor: pointer;

  /* The framework lights the whole rectangle of the location on hover: only the silhouette is lit */
  &&:hover {
    background-color: transparent;
    filter: brightness(1.2);
  }

  /* The shine of the framework would sweep the whole rectangle of the location: the silhouette is enough */
  &&::after {
    display: none;
  }
`;
