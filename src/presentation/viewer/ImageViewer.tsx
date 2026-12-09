import type { JSX } from "@solidjs/web/jsx-runtime";
import { createIsImageWiderThanViewer } from "../../application/appState/isImageWiderThanViewer";
import { moveToLeftPage } from "../../application/viewer/moveToLeftPage";
import { moveToRightPage } from "../../application/viewer/moveToRightPage";
import { zoomIn } from "../../application/viewer/zoomIn";
import { zoomOut } from "../../application/viewer/zoomOut";
import {
  componentVisibilityStore,
  fileNavigatorState,
  isImageWiderThanViewerState,
  notificationState,
  scrollPercentage2DState,
  userSettingsStore,
  viewerManagerState,
  zoomPercentageState,
} from "../signals";
import { ChevronLeft, ChevronRight } from "./items/ChevronIcons";
import { GamepadListener } from "./items/GamepadListener";
import { KeydownListener } from "./items/KeydownListener";
import { LandscapeListener } from "./items/LandscapeListener";
import { Loader } from "./items/Loader";
import { TapAreas } from "./items/TapAreas";
import { ViewerBody } from "./items/ViewerBody";
import { ViewerCanvas } from "./items/ViewerCanvas";
import { ViewerContent } from "./items/ViewerContent";

export const ImageViewer = (): JSX.Element => {
  return (
    <>
      <GamepadListener />
      <KeydownListener />
      <LandscapeListener />
      <ViewerBody
        onResize={handleResize}
        onClick={handleClick}
        onDoubleClick={runZoomIn}
        onSubClick={runZoomOut}
        onLeftSidePull={runMoveToLeftPage}
        onRightSidePull={runMoveToRightPage}
      >
        <ViewerContent>
          <ViewerCanvas />
        </ViewerContent>
      </ViewerBody>
      <TapAreas />
      <ChevronLeft />
      <ChevronRight />
      <Loader />
    </>
  );
};

/* -------------------------------------------------------------------------- */

const handleResize = (): void => {
  isImageWiderThanViewerState.setValue(
    createIsImageWiderThanViewer(viewerManagerState.value().isImageWiderThanViewer()),
  );
};

const handleClick = (): void => {
  componentVisibilityStore.setValue((v) =>
    v.menu === "visible" ? { ...v, menu: "fade-out" } : { ...v, menu: "visible" },
  );
};

const runZoomIn = (): void => {
  zoomIn(
    notificationState.setValue,
    scrollPercentage2DState.value(),
    userSettingsStore.value,
    viewerManagerState.value(),
    zoomPercentageState.value(),
    zoomPercentageState.setValue,
  );
};

const runZoomOut = (): void => {
  zoomOut(
    notificationState.setValue,
    scrollPercentage2DState.value(),
    userSettingsStore.value,
    viewerManagerState.value(),
    zoomPercentageState.value(),
    zoomPercentageState.setValue,
  );
};

const runMoveToLeftPage = (): void => {
  moveToLeftPage(
    fileNavigatorState.value(),
    fileNavigatorState.setValue,
    notificationState.setValue,
    scrollPercentage2DState.value(),
    userSettingsStore.value,
  );
};

const runMoveToRightPage = (): void => {
  moveToRightPage(
    fileNavigatorState.value(),
    fileNavigatorState.setValue,
    notificationState.setValue,
    scrollPercentage2DState.value(),
    userSettingsStore.value,
  );
};
