import { Sparkle } from "@lucide/solid";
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

export const SharpeningFilterButton = (): JSX.Element => {
  return (
    <Show when={userSettingsStore.value.shouldShowSharpeningFilterButton}>
      <Show when={filterStore.value.onSharpening} fallback={<SharpeningFilterIconButton />}>
        <SharpeningFilterIconAccentButton />
      </Show>
    </Show>
  );
};

/* -------------------------------------------------------------------------- */

const SharpeningFilterIconAccentButton = (): JSX.Element => {
  return (
    <LargeCircleAccentButton label={label} onClick={handleDisableFilter}>
      <Sparkle />
    </LargeCircleAccentButton>
  );
};

const SharpeningFilterIconButton = (): JSX.Element => {
  return (
    <LargeCircleButton label={label} onClick={handleEnableFilter}>
      <Sparkle />
    </LargeCircleButton>
  );
};

/* -------------------------------------------------------------------------- */

const label = "先鋭化";

const handleDisableFilter = (): void => {
  filterStore.setValue((v) => ({ ...v, onSharpening: false }));
  updateScrollPercentage2D(scrollPercentage2DState.value(), viewerManagerState.value());
};

const handleEnableFilter = (): void => {
  filterStore.setValue((v) => ({ ...v, onSharpening: true }));
  updateScrollPercentage2D(scrollPercentage2DState.value(), viewerManagerState.value());
};
