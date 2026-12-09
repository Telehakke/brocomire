import { FileText } from "@lucide/solid";
import type { JSX } from "@solidjs/web/jsx-runtime";
import { openFile } from "../../application/file/openFile";
import { PDFFileManager } from "../../infrastructure/file/pdfFileManager";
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

export const PDFFileOpenButton = (): JSX.Element => {
  return (
    <FileOpenButton label="PDFファイルを開く" accept=".pdf" onChange={handleChange}>
      <FileText />
    </FileOpenButton>
  );
};

/* -------------------------------------------------------------------------- */

const handleChange = async (files: FileList | null): Promise<void> => {
  const file = files?.[0];
  if (file == null) return;

  const fileManager = await PDFFileManager.create(file);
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
