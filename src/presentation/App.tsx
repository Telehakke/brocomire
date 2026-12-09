import { type JSX } from "@solidjs/web";
import { onSettled, Show } from "solid-js";
import { updateHistory } from "../application/viewer/updateHistory";
import { LocalStorageRepository } from "../infrastructure/userSettings/localStorageRepository";
import { Home } from "./home/Home";
import { Menu } from "./menu/Menu";
import { NotificationView } from "./notification/NotificationView";
import { SideMenu } from "./sideMenu/SideMenu";
import {
  componentVisibilityStore,
  fileManagerState,
  fileNavigatorState,
  userSettingsStore,
} from "./signals";
import { ImageViewer } from "./viewer/ImageViewer";

export const App = (): JSX.Element => {
  onSettled(() => {
    userSettingsStore.setValue(() => new LocalStorageRepository().load());
  });

  onSettled(() => {
    const handleChange = (): void => {
      // ブラウザが最小化されたら履歴を更新
      if (document.hidden) runUpdateHistory();
    };
    document.addEventListener("visibilitychange", handleChange);
    return (): void => {
      document.removeEventListener("visibilitychange", handleChange);
    };
  });

  return (
    <Show when={componentVisibilityStore.value.onViewer} fallback={<Home />}>
      <ImageViewer />
      <SideMenu />
      <Menu />
      <NotificationView />
    </Show>
  );
};

/* -------------------------------------------------------------------------- */

const runUpdateHistory = (): void => {
  updateHistory(
    fileManagerState.value(),
    fileNavigatorState.value(),
    userSettingsStore.value,
    (v) => userSettingsStore.setValue(() => v),
    new LocalStorageRepository(),
  );
};
