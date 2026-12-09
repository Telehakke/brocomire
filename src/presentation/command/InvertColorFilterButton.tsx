import { Droplet } from "@lucide/solid";
import type { JSX } from "@solidjs/web/jsx-runtime";
import { Show } from "solid-js";
import { LargeCircleAccentButton, LargeCircleButton } from "../components/Button";
import { filterStore, userSettingsStore } from "../signals";

export const InvertColorFilterButton = (): JSX.Element => {
  return (
    <Show when={userSettingsStore.value.shouldShowInvertColorButton}>
      <Show when={filterStore.value.onInvertColor} fallback={<InvertIconButton />}>
        <InvertIconAccentButton />
      </Show>
    </Show>
  );
};

/* -------------------------------------------------------------------------- */

const InvertIconAccentButton = (): JSX.Element => {
  return (
    <LargeCircleAccentButton label={label} onClick={handleDisableFilter}>
      <Droplet />
    </LargeCircleAccentButton>
  );
};

const InvertIconButton = (): JSX.Element => {
  return (
    <LargeCircleButton label={label} onClick={handleEnableFilter}>
      <Droplet />
    </LargeCircleButton>
  );
};

/* -------------------------------------------------------------------------- */

const label = "色の反転";

const handleDisableFilter = (): void => {
  filterStore.setValue((v) => ({ ...v, onInvertColor: false }));
};

const handleEnableFilter = (): void => {
  filterStore.setValue((v) => ({ ...v, onInvertColor: true }));
};
