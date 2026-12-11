import { defaultTheme, GameTheme } from '@gamepark/react-game';
import background from '../images/table/background.webp';

/** The table is the illustrated background approved by Damien, without the default dark overlay */
export const THEME: GameTheme = {
  ...defaultTheme,
  root: {
    ...defaultTheme.root,
    background: { image: background, overlay: 'rgba(0, 0, 0, 0)' }
  }
};
