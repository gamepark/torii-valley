import { css } from '@emotion/react';
import { faHandPointer } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { ItemMenuButton } from '@gamepark/react-game';
import { MaterialMove } from '@gamepark/rules-api';
import { LOCATION_TYPE } from '@gamepark/torii-valley/material/LocationType';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { Trans } from 'react-i18next';
import { half } from '../locators/layout/Geometry';
import { SEAL_SIZE } from '../locators/layout/MaterialSizes';

/**
 * The button, 2 em wide, stands on the right of the Seal, clear of it by `clearance` (em of the table). On a phone held
 * sideways, the whole table is drawn small: the button and its label are drawn `phoneScale` times larger there.
 */
const USE_BUTTON = { halfWidth: 1, clearance: 0.5, phoneScale: 2.2 };

/** Where the centre of the button stands, in em of the button, for a button drawn `scale` times larger than the table */
const buttonX = (scale: number) => (half(SEAL_SIZE.width) + USE_BUTTON.clearance + USE_BUTTON.halfWidth * scale) / scale;

/** A phone held sideways: the screen is low */
const PHONE_LANDSCAPE = '(orientation: landscape) and (max-height: 500px)';

const PHONE_CSS = css`
  @media ${PHONE_LANDSCAPE} {
    && {
      font-size: ${USE_BUTTON.phoneScale}em;
      transform: translate(-50%, -50%) translate(${buttonX(USE_BUTTON.phoneScale)}em, 0);
    }
  }
`;

type UseSealButtonProps = {
  move: MaterialMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>;
};

/** "Use" beside the Water or Bamboo Seal of the active Artist: its power acts only once pressed */
export const UseSealButton = ({ move }: UseSealButtonProps) => (
  <ItemMenuButton move={move} x={buttonX(1)} y={0} labelPosition="right" label={<Trans i18nKey="seal.use" />} css={PHONE_CSS}>
    <FontAwesomeIcon icon={faHandPointer} />
  </ItemMenuButton>
);
