import type { JSX } from "@solidjs/web/jsx-runtime";
import { createEffect, Show } from "solid-js";
import {
  fadeOutNotification,
  hideNotification,
} from "../../domain/models/notification/notification";
import { Badge } from "../components/Badge";
import { notificationState } from "../signals";
import { safeAreaPaddingBottom } from "../utils/safeAreaPadding";

export const NotificationView = (): JSX.Element => {
  return (
    <Show when={notificationState.value().visibility !== "hidden"}>
      <div
        class="pointer-events-none fixed bottom-4 left-1/2 -translate-x-1/2"
        style={safeAreaPaddingBottom}
      >
        <Text />
      </div>
    </Show>
  );
};

/* -------------------------------------------------------------------------- */

const Text = (): JSX.Element => {
  let timerId: number | undefined = undefined;

  createEffect(
    () => notificationState.value(),
    (notification) => {
      if (notification.visibility !== "visible") return;

      window.clearTimeout(timerId);
      timerId = window.setTimeout(() => {
        notificationState.setValue((v) => fadeOutNotification(v));
      }, 1000);
    },
  );

  return (
    <div
      class="data-[state=visible]:animate-fade-in data-[state=fade-out]:animate-fade-out data-[state=fade-out]:opacity-0"
      data-state={notificationState.value().visibility}
      onAnimationEnd={handleAnimationEnd}
    >
      <Badge class="tabular-nums"> {notificationState.value().message}</Badge>
    </div>
  );
};

const handleAnimationEnd = (): void => {
  if (notificationState.value().visibility !== "fade-out") return;

  notificationState.setValue((v) => hideNotification(v));
};
