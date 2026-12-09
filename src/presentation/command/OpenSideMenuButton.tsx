import { Settings } from "@lucide/solid";
import type { JSX } from "@solidjs/web/jsx-runtime";
import { LargeCircleButton } from "../components/Button";
import { componentVisibilityStore } from "../signals";

export const OpenSideMenuButton = (): JSX.Element => {
  return (
    <LargeCircleButton label="設定" onClick={handleClick}>
      <Settings />
    </LargeCircleButton>
  );
};

/* -------------------------------------------------------------------------- */

const handleClick = (): void => {
  componentVisibilityStore.setValue((v) => ({ ...v, onSideMenu: true }));
};
