export type ComponentVisibility = Readonly<{
  chevronMark: ChevronMark;
  menu: Visibility;
  onLoading: boolean;
  onPageNavigation: boolean;
  onSideMenu: boolean;
  onViewer: boolean;
}>;

export type ComponentVisibilitySetter = (value: ComponentVisibility) => void;

export type ChevronMark = "none" | "left" | "right";

type Visibility = "visible" | "fade-out" | "none";

export const componentVisibilityDefault: ComponentVisibility = {
  chevronMark: "none",
  menu: "none",
  onLoading: false,
  onPageNavigation: false,
  onSideMenu: false,
  onViewer: false,
};
