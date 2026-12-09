import type { JSX } from "@solidjs/web/jsx-runtime";

export const LinearProgress = (props: {
  class?: JSX.ClassValue;
  value: number;
  max: number;
}): JSX.Element => {
  return (
    <progress
      class={["progress progress-accent bg-secondary", props.class ?? ""]}
      value={props.value}
      max={props.max}
    />
  );
};
