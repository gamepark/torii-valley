import { TORII_VALLEY_OPTIONS_SPEC_V2 } from '@gamepark/torii-valley/ToriiValleyOptions';
import { ToriiValleyRules } from '@gamepark/torii-valley/ToriiValleyRules';
import { ToriiValleySetup } from '@gamepark/torii-valley/ToriiValleySetup';
import { GameProvider } from '@gamepark/react-game';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { GAME_ANIMATIONS } from './animations/GameAnimations';
import { App } from './App';
import './dev/demoState';
import { LOCATORS } from './locators/Locators';
import { MATERIAL } from './material/Material';
import { ToriiValleyScoring } from './scoring/ToriiValleyScoring';
import { THEME } from './theme';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GameProvider
      game="torii-valley"
      Rules={ToriiValleyRules}
      optionsSpec={TORII_VALLEY_OPTIONS_SPEC_V2}
      GameSetup={ToriiValleySetup}
      material={MATERIAL}
      locators={LOCATORS}
      animations={GAME_ANIMATIONS}
      theme={THEME}
      scoring={new ToriiValleyScoring()}
    >
      <App />
    </GameProvider>
  </StrictMode>
);
