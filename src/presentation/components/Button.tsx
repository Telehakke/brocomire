import type { JSX } from "@solidjs/web/jsx-runtime";

export const LargeOutlineButton = (props: {
  label: string;
  onClick: () => void;
  children: JSX.Element;
}): JSX.Element => {
  return (
    <button
      class="btn btn-outline btn-xl btn-secondary flex flex-col gap-0 rounded-xl text-xs font-normal select-none"
      onClick={() => props.onClick()}
    >
      {props.children}
      <div>{props.label}</div>
    </button>
  );
};

export const LargeCircleButton = (props: {
  label: string;
  onClick: () => void;
  children: JSX.Element;
}): JSX.Element => {
  return (
    <div class="flex w-16 flex-col items-center gap-2 select-none">
      <button class="btn btn-circle btn-accent btn-xl" onClick={() => props.onClick()}>
        {props.children}
      </button>
      <div class="text-accent-content bg-accent px-1 text-[10px] text-nowrap">{props.label}</div>
    </div>
  );
};

export const LargeCircleAccentButton = (props: {
  label: string;
  onClick: () => void;
  children: JSX.Element;
}): JSX.Element => {
  return (
    <div class="flex w-16 flex-col items-center gap-2 select-none">
      <button class="btn btn-circle btn-primary btn-xl" onClick={() => props.onClick()}>
        {props.children}
      </button>
      <div class="text-accent-content bg-accent px-1 text-[10px] text-nowrap">{props.label}</div>
    </div>
  );
};
