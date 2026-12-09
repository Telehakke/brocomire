import { Bookmark } from "@lucide/solid";
import type { JSX } from "@solidjs/web/jsx-runtime";
import { Show } from "solid-js";
import { createBookmarkIndex } from "../../application/appState/bookmarkIndex";
import { moveToIndexPage } from "../../application/viewer/moveToIndexPage";
import { LargeCircleButton } from "../components/Button";
import {
  bookmarkIndexState,
  fileNavigatorState,
  notificationState,
  scrollPercentage2DState,
  userSettingsStore,
} from "../signals";

export const BookmarkButton = (): JSX.Element => {
  return (
    <Show when={userSettingsStore.value.shouldShowBookmarkButton}>
      <div class="flex gap-8">
        <AddBookmarkButton />
        <GoToBookmarkButton />
      </div>
    </Show>
  );
};

/* -------------------------------------------------------------------------- */

const AddBookmarkButton = (): JSX.Element => {
  return (
    <LargeCircleButton label="しおり" onClick={handleBookmark}>
      <Bookmark />
    </LargeCircleButton>
  );
};

const GoToBookmarkButton = (): JSX.Element => {
  return (
    <Show when={bookmarkIndexState.value() != null}>
      <LargeCircleButton label="ページ移動" onClick={handleMoveToIndexPage}>
        <div class="grid place-items-center text-sm tabular-nums">
          {bookmarkIndexState.value()! + 1}
        </div>
      </LargeCircleButton>
    </Show>
  );
};

/* -------------------------------------------------------------------------- */

const handleBookmark = (): void => {
  bookmarkIndexState.setValue(createBookmarkIndex(fileNavigatorState.value().currentIndex));
};

const handleMoveToIndexPage = (): void => {
  if (bookmarkIndexState.value() === null) return;

  moveToIndexPage(
    bookmarkIndexState.value()!,
    fileNavigatorState.value(),
    fileNavigatorState.setValue,
    notificationState.setValue,
    scrollPercentage2DState.value(),
    userSettingsStore.value,
  );
};
