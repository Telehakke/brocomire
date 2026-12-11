import type { JSX } from "@solidjs/web/jsx-runtime";
import { onCleanup, Show } from "solid-js";
import { BookFormatButton } from "../command/BookFormatButton";
import { BookmarkButton } from "../command/BookmarkButton";
import { FullscreenButton } from "../command/FullscreenButton";
import { InvertColorFilterButton } from "../command/InvertColorFilterButton";
import { InvertLightnessButton } from "../command/InvertLightnessButton";
import { OpenPageNavigationButton } from "../command/OpenPageNavigationButton";
import { OpenSideMenuButton } from "../command/OpenSideMenuButton";
import { PageNavigation } from "../command/PageNavigation";
import { SharpeningFilterButton } from "../command/SharpeningFilterButton";
import { ViewerCloseButton } from "../command/ViewerCloseButton";
import { ClockView } from "../infos/ClockView";
import { ProgressBar } from "../infos/ProgressBar";
import { componentVisibilityStore, userSettingsStore } from "../signals";
import {
  safeAreaPaddingBottom,
  safeAreaPaddingLeft,
  safeAreaPaddingRight,
  safeAreaPaddingTop,
} from "../utils/safeAreaPadding";

export const Menu = (): JSX.Element => {
  return (
    <div class="select-none">
      <Show when={userSettingsStore.value.shouldShowClock}>
        <ClockViewContainer style={{ opacity: `${userSettingsStore.value.menuOpacity}%` }} />
      </Show>
      <Show when={userSettingsStore.value.shouldShowProgressBar}>
        <ProgressBarContainer style={{ opacity: `${userSettingsStore.value.menuOpacity}%` }} />
      </Show>
      <Show when={componentVisibilityStore.value.menu !== "none"}>
        <div
          class="data-[state=visible]:animate-fade-in data-[state=fade-out]:animate-fade-out data-[state=fade-out]:opacity-0"
          data-state={componentVisibilityStore.value.menu}
          onAnimationEnd={handleAnimationEnd}
        >
          <ClockViewContainer />
          <ProgressBarContainer />
          <CommandContainer />
        </div>
      </Show>
    </div>
  );
};

const handleAnimationEnd = (): void => {
  if (componentVisibilityStore.value.menu !== "fade-out") return;

  componentVisibilityStore.setValue((v) => ({ ...v, menu: "none" }));
};

/* -------------------------------------------------------------------------- */

const ClockViewContainer = (props: { style?: JSX.CSSProperties }): JSX.Element => {
  return (
    <div
      class="fixed top-8 right-4 flex gap-2 text-xs"
      style={{ ...props.style, ...safeAreaPaddingTop, ...safeAreaPaddingRight }}
    >
      <ClockView />
    </div>
  );
};

const ProgressBarContainer = (props: { style?: JSX.CSSProperties }): JSX.Element => {
  return (
    <div
      class="fixed bottom-1 left-1/2 grid w-full -translate-x-1/2 place-items-center"
      style={props.style}
    >
      <ProgressBar />
    </div>
  );
};

const CommandContainer = (): JSX.Element => {
  onCleanup(() => {
    componentVisibilityStore.setValue((v) => ({ ...v, onPageNavigation: false }));
  });

  return (
    <div
      class="fixed bottom-12 w-full"
      style={{ ...safeAreaPaddingBottom, ...safeAreaPaddingLeft, ...safeAreaPaddingRight }}
    >
      <Show
        when={componentVisibilityStore.value.onPageNavigation}
        fallback={
          <div class="flex flex-wrap justify-center gap-8">
            <ViewerCloseButton />
            <OpenSideMenuButton />
            <BookFormatButton />
            <OpenPageNavigationButton />
            <SharpeningFilterButton />
            <InvertColorFilterButton />
            <InvertLightnessButton />
            <BookmarkButton />
            <FullscreenButton />
          </div>
        }
      >
        <PageNavigation />
      </Show>
    </div>
  );
};
