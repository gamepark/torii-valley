import { FailuresDialog, FullscreenDialog, LoadingScreen, MaterialGameSounds, MaterialHeader, MaterialImageLoader, Menu, useGame } from '@gamepark/react-game';
import { MaterialGame } from '@gamepark/rules-api';
import { useEffect, useState } from 'react';
import { GameDisplay } from './GameDisplay';
import { HEADERS } from './headers/Headers';
import { IS_DEVELOPMENT } from './dev/isDevelopment';

/** In production, the loading screen stays at least this long (ms), so that it does not just flash */
const MIN_LOADING_TIME = 2000;

export function App() {
  const game = useGame<MaterialGame>();
  const [isJustDisplayed, setJustDisplayed] = useState(true);
  const [isImagesLoading, setImagesLoading] = useState(true);
  useEffect(() => {
    setTimeout(() => setJustDisplayed(false), IS_DEVELOPMENT ? 0 : MIN_LOADING_TIME);
  }, []);
  const loading = !game || isJustDisplayed || isImagesLoading;
  return (
    <>
      {!!game && <GameDisplay />}
      <LoadingScreen display={loading} />
      <MaterialHeader rulesStepsHeaders={HEADERS} loading={loading} />
      <MaterialImageLoader onImagesLoad={() => setImagesLoading(false)} />
      <MaterialGameSounds />
      <Menu />
      <FailuresDialog />
      <FullscreenDialog />
    </>
  );
}
