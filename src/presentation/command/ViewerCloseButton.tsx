import { BookX } from "@lucide/solid";
import type { JSX } from "@solidjs/web/jsx-runtime";
import { closeViewer } from "../../application/viewer/closeViewer";
import { LocalStorageRepository } from "../../infrastructure/userSettings/localStorageRepository";
import { LargeCircleButton } from "../components/Button";
import {
  bookmarkIndexState,
  cacheState,
  componentVisibilityStore,
  fileManagerState,
  fileNavigatorState,
  userSettingsStore,
  zoomPercentageState,
} from "../signals";

export const ViewerCloseButton = (): JSX.Element => {
  return (
    <LargeCircleButton label="本を閉じる" onClick={handleClick}>
      <BookX />
    </LargeCircleButton>
  );
};

/* -------------------------------------------------------------------------- */

const handleClick = (): void => {
  closeViewer(
    bookmarkIndexState.setValue,
    cacheState.value(),
    (v) => componentVisibilityStore.setValue(() => v),
    fileManagerState.value(),
    fileNavigatorState.value(),
    userSettingsStore.value,
    (v) => userSettingsStore.setValue(() => v),
    new LocalStorageRepository(),
    zoomPercentageState.setValue,
  );
};
