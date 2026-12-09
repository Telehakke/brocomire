import { createRoot, createSignal, createStore } from "solid-js";
import { createBookmarkIndex } from "../application/appState/bookmarkIndex";
import { componentVisibilityDefault } from "../application/appState/componentVisibility";
import { filterDefault } from "../application/appState/filter";
import { createIsImageWiderThanViewer } from "../application/appState/isImageWiderThanViewer";
import { createIsLandscape } from "../application/appState/isLandscape";
import type { Cache } from "../domain/models/file/cache";
import type { FileManager } from "../domain/models/file/fileManager";
import { createFileNavigator } from "../domain/models/file/fileNavigator";
import { initNotification } from "../domain/models/notification/notification";
import { ScrollPercentage2D } from "../domain/models/scroll/scrollPercentage2D";
import { createUserSettings } from "../domain/models/userSettings/userSettings";
import type { ViewerManager } from "../domain/models/viewer/viewerManager";
import { createZoomPercentage, ZOOM_PERCENTAGE_MIN } from "../domain/models/zoom/zoomPercentage";
import { BlobCache } from "../infrastructure/file/blobCache";
import { NullFileManager } from "../infrastructure/file/nullFileManager";
import { ImageViewerManager } from "../infrastructure/viewer/imageViewerManager";

export const bookmarkIndexState = createRoot(() => {
  const [value, setValue] = createSignal(createBookmarkIndex());
  return { value, setValue };
});

export const cacheState = createRoot(() => {
  const [value, setValue] = createSignal<Cache>(new BlobCache());
  return { value, setValue };
});

export const componentVisibilityStore = createRoot(() => {
  const [value, setValue] = createStore(componentVisibilityDefault);
  return { value, setValue };
});

export const fileManagerState = createRoot(() => {
  const [value, setValue] = createSignal<FileManager>(new NullFileManager());
  return { value, setValue };
});

export const fileNavigatorState = createRoot(() => {
  const [value, setValue] = createSignal(createFileNavigator(0, 0));
  return { value, setValue };
});

export const filterStore = createRoot(() => {
  const [value, setValue] = createStore(filterDefault);
  return { value, setValue };
});

export const isImageWiderThanViewerState = createRoot(() => {
  const [value, setValue] = createSignal(createIsImageWiderThanViewer(undefined));
  return { value, setValue };
});

export const isLandscapeState = createRoot(() => {
  const [value, setValue] = createSignal(createIsLandscape(false));
  return { value, setValue };
});

export const notificationState = createRoot(() => {
  const [value, setValue] = createSignal(initNotification());
  return { value, setValue };
});

export const scrollPercentage2DState = createRoot(() => {
  const [value, setValue] = createSignal(new ScrollPercentage2D());
  return { value, setValue };
});

export const viewerManagerState = createRoot(() => {
  const [value, setValue] = createSignal<ViewerManager>(new ImageViewerManager());
  return { value, setValue };
});

export const zoomPercentageState = createRoot(() => {
  const [value, setValue] = createSignal(createZoomPercentage(ZOOM_PERCENTAGE_MIN));
  return { value, setValue };
});

export const userSettingsStore = createRoot(() => {
  const [value, setValue] = createStore(createUserSettings());
  return { value, setValue };
});
