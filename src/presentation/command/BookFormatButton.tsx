import { TextAlignJustify } from "@lucide/solid";
import type { JSX } from "@solidjs/web/jsx-runtime";
import { Show } from "solid-js";
import { setBookFormat } from "../../domain/models/userSettings/userSettings";
import {
  BookFormatEnum,
  type BookFormat,
} from "../../domain/models/userSettings/valueObjects/bookFormat";
import { LocalStorageRepository } from "../../infrastructure/userSettings/localStorageRepository";
import { LargeCircleButton } from "../components/Button";
import { userSettingsStore } from "../signals";

export const BookFormatButton = (): JSX.Element => {
  return (
    <Show
      when={userSettingsStore.value.bookFormat === BookFormatEnum.vertical}
      fallback={<ToVertical />}
    >
      <ToHorizontal />
    </Show>
  );
};

/* -------------------------------------------------------------------------- */

const ToVertical = (): JSX.Element => {
  return (
    <LargeCircleButton label="横書き" onClick={handleSwitchToVertical}>
      <TextAlignJustify />
    </LargeCircleButton>
  );
};

const ToHorizontal = (): JSX.Element => {
  return (
    <LargeCircleButton label="縦書き" onClick={handleSwitchToHorizontal}>
      <TextAlignJustify class="rotate-90" />
    </LargeCircleButton>
  );
};

/* -------------------------------------------------------------------------- */

const handleSwitchToVertical = (): void => {
  userSettingsStore.setValue((v) =>
    setBookFormat(v, BookFormatEnum.vertical as BookFormat, new LocalStorageRepository()),
  );
};

const handleSwitchToHorizontal = (): void => {
  userSettingsStore.setValue((v) =>
    setBookFormat(v, BookFormatEnum.horizontal as BookFormat, new LocalStorageRepository()),
  );
};
