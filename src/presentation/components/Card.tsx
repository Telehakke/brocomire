import type { JSX } from "@solidjs/web/jsx-runtime";
import { Show } from "solid-js";

export const Card = (props: { footer?: JSX.Element; children: JSX.Element }): JSX.Element => {
  return (
    <div class="space-y-1">
      <Content>{props.children}</Content>
      <Footer {...props} />
    </div>
  );
};

/* -------------------------------------------------------------------------- */

const Content = (props: { children: JSX.Element }): JSX.Element => {
  return (
    <div class="bg-base-200 divide-base-300 border-base-300 divide-y rounded-lg border">
      {props.children}
    </div>
  );
};

const Footer = (props: { footer?: JSX.Element }): JSX.Element => {
  return (
    <Show when={props.footer != null}>
      <p class="mx-2 text-xs whitespace-pre-wrap text-neutral-400">{props.footer}</p>
    </Show>
  );
};
