import { LoaderCircle } from "@lucide/solid";
import type { JSX } from "@solidjs/web/jsx-runtime";
import { Show } from "solid-js";
import { componentVisibilityStore } from "../../signals";

export const Loader = (): JSX.Element => {
  return (
    <Show when={componentVisibilityStore.value.onLoading}>
      <LoaderCircle class="stroke-primary fixed inset-0 m-auto inline size-16 animate-spin" />
    </Show>
  );
};
