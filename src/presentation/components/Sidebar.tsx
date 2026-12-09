import { X } from "@lucide/solid";
import type { JSX } from "@solidjs/web/jsx-runtime";
import { createEffect } from "solid-js";

export const Sidebar = (props: {
  open: boolean;
  onChange: (open: boolean) => void;
  style?: JSX.CSSProperties;
  children: JSX.Element;
}): JSX.Element => {
  return (
    <div class="drawer">
      <Checkbox {...props} />
      <div class="drawer-side">
        <label class="drawer-overlay fixed inset-0" for={id} aria-label="close sidebar" />
        <div
          class="menu bg-base-100 h-full w-80 overflow-scroll overscroll-none p-0"
          style={props.style}
        >
          <div class="p-4">
            <CloseButton {...props} />
            {props.children}
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */

const id = "drawer";

const Checkbox = (props: { open: boolean; onChange: (open: boolean) => void }): JSX.Element => {
  return (
    <input
      class="drawer-toggle"
      id={id}
      type="checkbox"
      checked={props.open}
      onChange={(ev) => props.onChange(ev.currentTarget.checked)}
    />
  );
};

const CloseButton = (props: { open: boolean }): JSX.Element => {
  let button: HTMLButtonElement | undefined;

  createEffect(
    () => props.open,
    (open) => {
      if (!open) return;

      window.setTimeout(() => {
        button?.focus();
      }, 200);
    },
  );

  return (
    <button class="btn btn-circle btn-ghost btn-secondary" onClick={handleClick} ref={button}>
      <X />
    </button>
  );
};

const handleClick = (): void => {
  document.querySelector<HTMLElement>(`#${id}`)?.click();
};
