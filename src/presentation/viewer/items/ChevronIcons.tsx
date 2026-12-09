import { CircleChevronLeft, CircleChevronRight } from "@lucide/solid";
import type { JSX } from "@solidjs/web/jsx-runtime";
import { Show } from "solid-js";
import { componentVisibilityStore } from "../../signals";
import { safeAreaPaddingLeft, safeAreaPaddingRight } from "../../utils/safeAreaPadding";

export const ChevronLeft = (): JSX.Element => {
  return (
    <Show when={componentVisibilityStore.value.chevronMark === "left"}>
      <div class="fixed top-1/2 left-0 -translate-y-1/2" style={safeAreaPaddingLeft}>
        <CircleChevronLeft class="stroke-primary size-15" />
      </div>
    </Show>
  );
};

export const ChevronRight = (): JSX.Element => {
  return (
    <Show when={componentVisibilityStore.value.chevronMark === "right"}>
      <div class="fixed top-1/2 right-0 -translate-y-1/2" style={safeAreaPaddingRight}>
        <CircleChevronRight class="stroke-primary size-15" />
      </div>
    </Show>
  );
};
