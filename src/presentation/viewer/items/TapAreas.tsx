import type { JSX } from "@solidjs/web/jsx-runtime";
import { Show } from "solid-js";
import { handleBottomEdgeSubClick } from "../../../application/viewer/handleBottomEdgeSubClick";
import { handleLeftEdgeClick } from "../../../application/viewer/handleLeftEdgeClick";
import { handleLeftEdgeSubClick } from "../../../application/viewer/handleLeftEdgeSubClick";
import { handleRightEdgeClick } from "../../../application/viewer/handleRightEdgeClick";
import { handleRightEdgeSubClick } from "../../../application/viewer/handleRightEdgeSubClick";
import { handleTopOrBottomEdgeClick } from "../../../application/viewer/handleTopOrBottomEdgeClick";
import { scrollByXPx } from "../../../application/viewer/scrollByXPx";
import { scrollByYPx } from "../../../application/viewer/scrollByYPx";
import {
  SizeEnum,
  type SizeValue,
} from "../../../domain/models/userSettings/valueObjects/tapAreaSize";
import { exhaustiveCheck } from "../../../shared/exhaustiveCheck";
import {
  fileNavigatorState,
  notificationState,
  scrollPercentage2DState,
  userSettingsStore,
  viewerManagerState,
} from "../../signals";
import { TapArea } from "./TapArea";

export const TapAreas = (): JSX.Element => {
  return (
    <>
      <Show when={userSettingsStore.value.tapAreaSize.height !== SizeEnum.none}>
        <TapArea
          class="inset-x-0 top-0"
          style={{
            height: getSizeLength(userSettingsStore.value.tapAreaSize.height),
          }}
          onClick={wrapHandleTopOrBottomEdgeClick}
          onSubClick={wrapHandleBottomEdgeSubClick}
          onScroll={(deltaX) => handleHorizontalScroll(deltaX)}
        />
        <TapArea
          class="inset-x-0 bottom-0"
          style={{
            height: getSizeLength(userSettingsStore.value.tapAreaSize.height),
          }}
          onClick={wrapHandleTopOrBottomEdgeClick}
          onSubClick={wrapHandleBottomEdgeSubClick}
          onScroll={(deltaX) => handleHorizontalScroll(deltaX)}
        />
      </Show>
      <Show when={userSettingsStore.value.tapAreaSize.width !== SizeEnum.none}>
        <TapArea
          class="inset-y-0 left-0"
          style={{
            width: getSizeLength(userSettingsStore.value.tapAreaSize.width),
          }}
          onClick={wrapHandleLeftEdgeClick}
          onSubClick={wrapHandleLeftEdgeSubClick}
          onScroll={(_, deltaY) => handleVerticalScroll(deltaY)}
        />
      </Show>
      <Show when={userSettingsStore.value.tapAreaSize.width !== SizeEnum.none}>
        <TapArea
          class="inset-y-0 right-0"
          style={{
            width: getSizeLength(userSettingsStore.value.tapAreaSize.width),
          }}
          onClick={wrapHandleRightEdgeClick}
          onSubClick={wrapHandleRightEdgeSubClick}
          onScroll={(_, deltaY) => handleVerticalScroll(deltaY)}
        />
      </Show>
    </>
  );
};

/* -------------------------------------------------------------------------- */

const getSizeLength = (value: SizeValue): string => {
  switch (value) {
    case "none":
      return "0px";
    case "s":
      return "75px";
    case "m":
      return "100px";
    case "l":
      return "125px";
    default:
      exhaustiveCheck(value);
      throw new Error();
  }
};

/* -------------------------------------------------------------------------- */

const wrapHandleLeftEdgeClick = (): void => {
  handleLeftEdgeClick(
    fileNavigatorState.value(),
    fileNavigatorState.setValue,
    notificationState.setValue,
    scrollPercentage2DState.value(),
    userSettingsStore.value,
    viewerManagerState.value(),
  );
};

const wrapHandleLeftEdgeSubClick = (): void => {
  handleLeftEdgeSubClick(
    fileNavigatorState.value(),
    fileNavigatorState.setValue,
    notificationState.setValue,
    scrollPercentage2DState.value(),
    userSettingsStore.value,
    viewerManagerState.value(),
  );
};

const wrapHandleRightEdgeClick = (): void => {
  handleRightEdgeClick(
    fileNavigatorState.value(),
    fileNavigatorState.setValue,
    notificationState.setValue,
    scrollPercentage2DState.value(),
    userSettingsStore.value,
    viewerManagerState.value(),
  );
};

const wrapHandleRightEdgeSubClick = (): void => {
  handleRightEdgeSubClick(
    fileNavigatorState.value(),
    fileNavigatorState.setValue,
    notificationState.setValue,
    scrollPercentage2DState.value(),
    userSettingsStore.value,
    viewerManagerState.value(),
  );
};

const wrapHandleTopOrBottomEdgeClick = (): void => {
  handleTopOrBottomEdgeClick(
    fileNavigatorState.value(),
    fileNavigatorState.setValue,
    notificationState.setValue,
    scrollPercentage2DState.value(),
    userSettingsStore.value,
    viewerManagerState.value(),
  );
};

const wrapHandleBottomEdgeSubClick = (): void => {
  handleBottomEdgeSubClick(
    fileNavigatorState.value(),
    fileNavigatorState.setValue,
    notificationState.setValue,
    scrollPercentage2DState.value(),
    userSettingsStore.value,
    viewerManagerState.value(),
  );
};

const handleVerticalScroll = (amount: number): void => {
  scrollByYPx(amount, userSettingsStore.value, viewerManagerState.value());
};

const handleHorizontalScroll = (amount: number): void => {
  scrollByXPx(amount, userSettingsStore.value, viewerManagerState.value());
};
