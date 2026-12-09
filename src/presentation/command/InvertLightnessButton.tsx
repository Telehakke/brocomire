import { Sun } from "@lucide/solid";
import type { JSX } from "@solidjs/web/jsx-runtime";
import { Show } from "solid-js";
import { updateScrollPercentage2D } from "../../application/viewer/updateScrollPercentage2D";
import { LargeCircleAccentButton, LargeCircleButton } from "../components/Button";
import {
  filterStore,
  scrollPercentage2DState,
  userSettingsStore,
  viewerManagerState,
} from "../signals";

export const InvertLightnessButton = (): JSX.Element => {
  return (
    <Show when={userSettingsStore.value.shouldShowInvertLightnessButton}>
      <Show when={filterStore.value.onInvertLightness} fallback={<InvertIconButton />}>
        <InvertIconAccentButton />
      </Show>
    </Show>
  );
};

/* -------------------------------------------------------------------------- */

const InvertIconAccentButton = (): JSX.Element => {
  return (
    <LargeCircleAccentButton label={label} onClick={handleDisableFilter}>
      <Sun />
    </LargeCircleAccentButton>
  );
};

const InvertIconButton = (): JSX.Element => {
  return (
    <LargeCircleButton label={label} onClick={handleEnableFilter}>
      <Sun />
    </LargeCircleButton>
  );
};

/* -------------------------------------------------------------------------- */

const label = "明度の反転";

const handleDisableFilter = (): void => {
  filterStore.setValue((v) => ({ ...v, onInvertLightness: false }));
  updateScrollPercentage2D(scrollPercentage2DState.value(), viewerManagerState.value());
};

const handleEnableFilter = (): void => {
  filterStore.setValue((v) => ({ ...v, onInvertLightness: true }));
  updateScrollPercentage2D(scrollPercentage2DState.value(), viewerManagerState.value());
};
