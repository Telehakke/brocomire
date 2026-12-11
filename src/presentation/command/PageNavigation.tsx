import type { JSX } from "@solidjs/web/jsx-runtime";
import { createEffect, createSignal, Show, untrack, type Accessor, type Setter } from "solid-js";
import { handleThumbnailClick } from "../../application/sideMenu/handleThumbnailClick";
import type { FileManager } from "../../domain/models/file/fileManager";
import type { BookFormatValue } from "../../domain/models/userSettings/valueObjects/bookFormat";
import { exhaustiveCheck } from "../../shared/exhaustiveCheck";
import { Slider } from "../components/Slider";
import {
  componentVisibilityStore,
  fileManagerState,
  fileNavigatorState,
  isLandscapeState,
  notificationState,
  scrollPercentage2DState,
  userSettingsStore,
  zoomPercentageState,
} from "../signals";

export const PageNavigation = (): JSX.Element => {
  const [blob, setBlob] = createSignal<Blob | undefined>(undefined);
  const [index, setIndex] = createSignal(
    untrack(() =>
      helper(userSettingsStore.value.bookFormat).correctIndex(
        fileNavigatorState.value().currentIndex,
        fileManagerState.value(),
      ),
    ),
  );

  return (
    <div class="flex flex-col-reverse items-center">
      <Backdrop />
      <div class="z-0 mx-auto w-8/10">
        <PageSlider setBlob={setBlob} index={index} setIndex={setIndex} />
      </div>
      <Thumbnail blob={blob} index={index} />
    </div>
  );
};

/* -------------------------------------------------------------------------- */

const Backdrop = (): JSX.Element => {
  return (
    <div
      class="bg-base-200/50 fixed inset-0"
      onClick={() => componentVisibilityStore.setValue((v) => ({ ...v, menu: "fade-out" }))}
    />
  );
};

/* -------------------------------------------------------------------------- */

const PageSlider = (props: {
  setBlob: Setter<Blob | undefined>;
  index: Accessor<number>;
  setIndex: Setter<number>;
}): JSX.Element => {
  return (
    <Slider
      label={(v) =>
        helper(userSettingsStore.value.bookFormat).sliderLabel(v, fileManagerState.value())
      }
      min={0}
      max={fileManagerState.value().getLength() - 1}
      isOriginEnd={helper(userSettingsStore.value.bookFormat).isOriginEnd}
      defaultValue={props.index()}
      onChange={(v) => handleSliderChange(props.setBlob, props.setIndex, v)}
    />
  );
};

/* -------------------------------------------------------------------------- */

const Thumbnail = (props: {
  blob: Accessor<Blob | undefined>;
  index: Accessor<number>;
}): JSX.Element => {
  let imageRef: HTMLImageElement | undefined;

  createEffect(
    () => props.blob(),
    (blob) => {
      const imageURL = createURL(blob);
      loadImage(imageRef, imageURL);
      return (): void => unloadImage(imageRef, imageURL);
    },
  );

  return (
    <Show when={props.blob() != null}>
      <button
        class="btn btn-primary btn-ghost z-1 size-auto rounded-none p-0"
        onClick={() => runHandleThumbnailClick(props.index)}
      >
        <img
          class={isLandscapeState.value() ? "h-[60dvh] w-auto" : "h-auto w-[60dvw]"}
          ref={imageRef}
        />
      </button>
    </Show>
  );
};

/* -------------------------------------------------------------------------- */

const createURL = (blob?: Blob): string | undefined => {
  if (blob == null) return undefined;
  return URL.createObjectURL(blob);
};

const loadImage = (image: HTMLImageElement | undefined, imageURL?: string): void => {
  if (image == null || imageURL == null) return;
  image.src = imageURL;
};

const unloadImage = (image: HTMLImageElement | undefined, imageURL?: string): void => {
  if (image == null || imageURL == null) return;
  image.src = "";
  URL.revokeObjectURL(imageURL);
};

/* -------------------------------------------------------------------------- */

type BookFormatFuncs = Readonly<{
  /** 書式に応じた正確なインデックスを返す */
  correctIndex: (index: number, fileManager: FileManager) => number;
  /** スライダーのラベル */
  sliderLabel: (value: number, fileManager: FileManager) => string;
  /** スライダーの原点 */
  isOriginEnd: boolean;
}>;

const horizontalFuncs: BookFormatFuncs = {
  correctIndex(index) {
    return index;
  },
  sliderLabel(value, fileManager) {
    return `ページ：${value + 1} / ${fileManager.getLength()}`;
  },
  isOriginEnd: false,
};

const verticalFuncs: BookFormatFuncs = {
  correctIndex(index, fileManager) {
    return fileManager.getLength() - index - 1;
  },
  sliderLabel(value, fileManager) {
    return `ページ：${fileManager.getLength() - value} / ${fileManager.getLength()}`;
  },
  isOriginEnd: true,
};

const helper = (value: BookFormatValue): BookFormatFuncs => {
  switch (value) {
    case "horizontal":
      return horizontalFuncs;
    case "vertical":
      return verticalFuncs;
    default:
      exhaustiveCheck(value);
      throw new Error();
  }
};

/* -------------------------------------------------------------------------- */

const handleSliderChange = async (
  setBlob: Setter<Blob | undefined>,
  setIndex: Setter<number>,
  value: number,
): Promise<void> => {
  setBlob(
    await fileManagerState
      .value()
      .getBlob(
        helper(userSettingsStore.value.bookFormat).correctIndex(value, fileManagerState.value()),
      ),
  );
  setIndex(value);
};

const runHandleThumbnailClick = (index: Accessor<number>): void => {
  const correctIndex = helper(userSettingsStore.value.bookFormat).correctIndex(
    index(),
    fileManagerState.value(),
  );

  handleThumbnailClick(
    (v) => componentVisibilityStore.setValue(() => v),
    fileNavigatorState.value(),
    fileNavigatorState.setValue,
    correctIndex,
    notificationState.setValue,
    scrollPercentage2DState.value(),
    userSettingsStore.value,
    zoomPercentageState.setValue,
  );
};
