import { Fullscreen as FullscreenIcon } from "@lucide/solid";
import type { JSX } from "@solidjs/web/jsx-runtime";
import { createSignal, Show, type Setter } from "solid-js";
import {
  canUseFullscreen,
  exitFullscreen,
  requestFullscreen,
} from "../../infrastructure/viewer/fullscreen";
import { LargeCircleAccentButton, LargeCircleButton } from "../components/Button";
import { userSettingsStore } from "../signals";

export const FullscreenButton = (): JSX.Element => {
  const [onFullscreen, setOnFullscreen] = createSignal(false);

  return (
    <Show when={userSettingsStore.value.shouldShowFullscreenButton}>
      <Show
        when={onFullscreen()}
        fallback={<FullscreenIconButton setOnFullscreen={setOnFullscreen} />}
      >
        <FullscreenIconAccentButton setOnFullscreen={setOnFullscreen} />
      </Show>
    </Show>
  );
};

/* -------------------------------------------------------------------------- */

const FullscreenIconAccentButton = (props: { setOnFullscreen: Setter<boolean> }): JSX.Element => {
  return (
    <LargeCircleAccentButton
      label={label}
      onClick={() => handleExitFullscreen(props.setOnFullscreen)}
    >
      <FullscreenIcon />
    </LargeCircleAccentButton>
  );
};

const FullscreenIconButton = (props: { setOnFullscreen: Setter<boolean> }): JSX.Element => {
  return (
    <LargeCircleButton label={label} onClick={() => handleRequestFullscreen(props.setOnFullscreen)}>
      <FullscreenIcon />
    </LargeCircleButton>
  );
};

/* -------------------------------------------------------------------------- */

const label = "全画面";

const handleExitFullscreen = (setOnFullscreen: Setter<boolean>): void => {
  exitFullscreen();
  setOnFullscreen(false);
};

const handleRequestFullscreen = (setOnFullscreen: Setter<boolean>): void => {
  if (!canUseFullscreen()) return;

  requestFullscreen();
  setOnFullscreen(true);
};
