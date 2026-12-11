import { ToriiValleyOptionsSpecV2 } from '@gamepark/torii-valley/ToriiValleyOptions'
import { ToriiValleyRules } from '@gamepark/torii-valley/ToriiValleyRules'
import { ToriiValleySetup } from '@gamepark/torii-valley/ToriiValleySetup'
import { GameProvider } from '@gamepark/react-game'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { gameAnimations } from './animations/GameAnimations'
import { App } from './App'
import './dev/demoState'
import { Locators } from './locators/Locators'
import { Material } from './material/Material'
import { theme } from './theme'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GameProvider
      game="torii-valley"
      Rules={ToriiValleyRules}
      optionsSpec={ToriiValleyOptionsSpecV2}
      GameSetup={ToriiValleySetup}
      material={Material}
      locators={Locators}
      animations={gameAnimations}
      theme={theme}
    >
      <App />
    </GameProvider>
  </StrictMode>
)
