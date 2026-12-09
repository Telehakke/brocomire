import type { JSX } from "@solidjs/web/jsx-runtime";
import { BookFormatEnum } from "../../domain/models/userSettings/valueObjects/bookFormat";
import { LinearProgress } from "../components/LinearProgress";
import { fileNavigatorState, userSettingsStore } from "../signals";

export const ProgressBar = (): JSX.Element => {
  return (
    <LinearProgress
      class={[
        "w-8/10",
        { "-scale-x-100": userSettingsStore.value.bookFormat === BookFormatEnum.vertical },
      ]}
      max={fileNavigatorState.value().fileLength - 1}
      value={fileNavigatorState.value().currentIndex}
    />
  );
};
