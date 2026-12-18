import { linkButtonCss, PlayMoveButton } from '@gamepark/react-game';
import { MaterialMoveBuilder } from '@gamepark/rules-api';
import { LOCATION_TYPE } from '@gamepark/torii-valley/material/LocationType';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { ReactNode } from 'react';

type HelpLinkProps = {
  type: MATERIAL_TYPE;
  /** The id of the item to show, when its help depends on it (a Seal, a Parchment) */
  id?: number;
  /** Filled by Trans with the text inside the tag */
  children?: ReactNode;
};

/** A discreet link, inside a help text, that opens the help of another piece of material */
export const HelpLink = ({ type, id, children }: HelpLinkProps) => (
  <PlayMoveButton css={linkButtonCss} move={MaterialMoveBuilder.displayMaterialHelp<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>(type, { id })} transient>
    {children}
  </PlayMoveButton>
);
