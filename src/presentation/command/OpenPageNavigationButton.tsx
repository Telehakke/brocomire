import { GitCommitHorizontal } from "@lucide/solid";
import type { JSX } from "@solidjs/web/jsx-runtime";
import { LargeCircleButton } from "../components/Button";
import { componentVisibilityStore } from "../signals";

export const OpenPageNavigationButton = (): JSX.Element => {
  return (
    <LargeCircleButton label="ページ移動" onClick={handleClick}>
      <GitCommitHorizontal />
    </LargeCircleButton>
  );
};

/* -------------------------------------------------------------------------- */

const handleClick = (): void => {
  componentVisibilityStore.setValue((v) => ({ ...v, onPageNavigation: true }));
};
