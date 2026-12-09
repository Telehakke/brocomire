import type { JSX } from "@solidjs/web/jsx-runtime";

export const Badge = (props: { class?: string; children: JSX.Element }): JSX.Element => {
  return (
    <div class={["badge badge-accent rounded-md select-none", props.class ?? ""]}>
      {props.children}
    </div>
  );
};
