export type Filter = Readonly<{
  onInvertColor: boolean;
  onInvertLightness: boolean;
  onSharpening: boolean;
}>;

export const filterDefault: Filter = {
  onInvertColor: false,
  onInvertLightness: false,
  onSharpening: false,
};
