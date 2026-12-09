import { FileArchive } from "@lucide/solid";
import type { JSX } from "@solidjs/web/jsx-runtime";
import { openFile } from "../../application/file/openFile";
import { ZipFileManager } from "../../infrastructure/file/zipFileManager";
import { LocalStorageRepository } from "../../infrastructure/userSettings/localStorageRepository";
import {
  componentVisibilityStore,
  fileManagerState,
  fileNavigatorState,
  notificationState,
  scrollPercentage2DState,
  userSettingsStore,
} from "../signals";
import { FileOpenButton } from "./FileOpenButtons";

export const ZipFileOpenButton = (): JSX.Element => {
  return (
    <FileOpenButton label="Zipファイルを開く" accept=".zip" onChange={handleChange}>
      <FileArchive />
    </FileOpenButton>
  );
};

/* -------------------------------------------------------------------------- */

const handleChange = async (files: FileList | null): Promise<void> => {
  const file = files?.[0];
  if (file == null) return;

  const fileManager = await ZipFileManager.create(file);
  fileManagerState.setValue(fileManager);
  openFile(
    (v) => componentVisibilityStore.setValue(() => v),
    fileManager,
    fileNavigatorState.setValue,
    notificationState.setValue,
    scrollPercentage2DState.value(),
    userSettingsStore.value,
    (v) => userSettingsStore.setValue(() => v),
    new LocalStorageRepository(),
  );
};
