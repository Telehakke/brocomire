import { FileImage } from "@lucide/solid";
import type { JSX } from "@solidjs/web/jsx-runtime";
import { openImageFiles } from "../../application/file/openImageFiles";
import { ImageFileManger } from "../../infrastructure/file/imageFileManager";
import {
  componentVisibilityStore,
  fileManagerState,
  fileNavigatorState,
  notificationState,
  scrollPercentage2DState,
  userSettingsStore,
} from "../signals";
import { FileOpenButton } from "./FileOpenButtons";

export const ImageFilesOpenButton = (): JSX.Element => {
  return (
    <FileOpenButton label="画像ファイルを開く" accept="image/*" multiple onChange={handleChange}>
      <FileImage />
    </FileOpenButton>
  );
};

/* -------------------------------------------------------------------------- */

const handleChange = (files: FileList | null): void => {
  if (files == null) return;

  const fileManager = ImageFileManger.create(Array.from(files));
  fileManagerState.setValue(fileManager);
  openImageFiles(
    (v) => componentVisibilityStore.setValue(() => v),
    fileManager,
    fileNavigatorState.setValue,
    notificationState.setValue,
    scrollPercentage2DState.value(),
    userSettingsStore.value,
  );
};
