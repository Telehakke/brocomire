import type { JSX } from "@solidjs/web/";
import { createEffect, onSettled } from "solid-js";
import { type IsImageWiderThanViewer } from "../../../application/appState/isImageWiderThanViewer";
import type { IsLandscape } from "../../../application/appState/isLandscape";
import { preloadFiles } from "../../../application/file/preloadFiles";
import type { ContentFitValue } from "../../../domain/models/userSettings/valueObjects/contentFit";
import type { IsSafeAreaEnabled } from "../../../domain/models/userSettings/valueObjects/isSafeAreaEnabled";
import {
  SAFE_AREA_LENGTH_MIN,
  type SafeAreaLength,
} from "../../../domain/models/userSettings/valueObjects/safeAreaLength";
import {
  cacheState,
  componentVisibilityStore,
  fileManagerState,
  fileNavigatorState,
  filterStore,
  isImageWiderThanViewerState,
  isLandscapeState,
  scrollPercentage2DState,
  userSettingsStore,
  viewerManagerState,
} from "../../signals";
import {
  safeAreaPaddingBottom,
  safeAreaPaddingLeft,
  safeAreaPaddingRight,
  safeAreaPaddingTop,
} from "../../utils/safeAreaPadding";
import { drawImages } from "../utils/drawImages";
import { getImages } from "../utils/getImages";

export const ViewerCanvas = (): JSX.Element => {
  let canvasRef: HTMLCanvasElement | undefined;
  let timerId: number | undefined;

  onSettled(() => {
    if (canvasRef == null) return;

    viewerManagerState.value().setCanvas(() => canvasRef);
  });

  createEffect(
    () => [
      cacheState.value(),
      fileManagerState.value(),
      fileNavigatorState.value(),
      filterStore.value.onInvertLightness,
      filterStore.value.onSharpening,
      userSettingsStore.value.bookFormat,
      userSettingsStore.value.displayMode,
      userSettingsStore.value.sharpeningFilterStrength,
      userSettingsStore.value.shouldPreload,
      scrollPercentage2DState.value(),
      viewerManagerState.value(),
    ],
    ([
      cache,
      fileManager,
      fileNavigator,
      onInvertLightness,
      onSharpening,
      bookFormat,
      displayMode,
      sharpeningFilterStrength,
      shouldPreload,
      scrollPercentage2D,
      viewerManager,
    ]) => {
      let isMounded = true;
      const ctx = canvasRef?.getContext("2d");
      if (canvasRef == null || ctx == null) return;

      void getImages(
        shouldPreload ? cache : undefined,
        bookFormat,
        displayMode,
        fileManager,
        fileNavigator,
      ).then((images) => {
        if (!isMounded) return;

        drawImages(
          canvasRef,
          ctx,
          images,
          isImageWiderThanViewerState.setValue,
          onInvertLightness,
          onSharpening,
          scrollPercentage2D,
          sharpeningFilterStrength,
          viewerManager,
        );
        preloadFiles(cache, fileManager, fileNavigator, userSettingsStore.value);
        window.clearInterval(timerId);
        componentVisibilityStore.setValue((v) => ({ ...v, onLoading: false }));
      });

      return (): void => {
        isMounded = false;
        timerId = window.setTimeout(() => {
          componentVisibilityStore.setValue((v) => ({ ...v, onLoading: true }));
        }, 100);
      };
    },
  );

  return (
    <canvas
      class={["m-auto", { invert: filterStore.value.onInvertColor }]}
      style={{
        ...safeAriaStyle(
          isLandscapeState.value(),
          userSettingsStore.value.isSafeAreaEnabled,
          userSettingsStore.value.safeAreaLength,
        ),
        ...canvasStyle(userSettingsStore.value.contentFit, isImageWiderThanViewerState.value()),
      }}
      ref={canvasRef}
    />
  );
};

/* -------------------------------------------------------------------------- */

const safeAriaStyle = (
  isLandscape: IsLandscape,
  isSafeAreaEnabled: IsSafeAreaEnabled,
  safeAreaLength: SafeAreaLength,
): JSX.CSSProperties => {
  if (!isSafeAreaEnabled) return {};
  if (isLandscape) return landscapeStyle(safeAreaLength);
  return portraitStyle(safeAreaLength);
};

const landscapeStyle = (safeAreaLength: SafeAreaLength): JSX.CSSProperties => {
  if (safeAreaLength === SAFE_AREA_LENGTH_MIN)
    return { ...safeAreaPaddingLeft, ...safeAreaPaddingRight };

  const value = `${safeAreaLength}px`;
  return { "padding-left": value, "padding-right": value };
};

const portraitStyle = (safeAreaLength: SafeAreaLength): JSX.CSSProperties => {
  if (safeAreaLength === SAFE_AREA_LENGTH_MIN)
    return { ...safeAreaPaddingTop, ...safeAreaPaddingBottom };

  const value = `${safeAreaLength}px`;
  return { "padding-top": value, "padding-bottom": value };
};

/* -------------------------------------------------------------------------- */

const canvasStyle = (
  contentFit: ContentFitValue,
  isImageWiderThanViewer: IsImageWiderThanViewer,
): JSX.CSSProperties => {
  if (isImageWiderThanViewer == null)
    return { width: "100%", height: "100%", "object-fit": "contain" };
  return isImageWiderThanViewer ? canvasStyleMap[contentFit][0] : canvasStyleMap[contentFit][1];
};

const canvasStyleMap: Record<ContentFitValue, [JSX.CSSProperties, JSX.CSSProperties]> = {
  all: [
    { width: "100%", height: "auto" },
    { width: "auto", height: "100%" },
  ],
  fill: [
    { width: "auto", height: "100%" },
    { width: "100%", height: "auto" },
  ],
};
