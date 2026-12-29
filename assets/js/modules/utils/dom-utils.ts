export interface ToggleScreensOptions {
  hide?: ReadonlyArray<HTMLElement | null | undefined>;
  show?: ReadonlyArray<HTMLElement | null | undefined>;
}

export function setHidden(element: HTMLElement | null | undefined, hidden: boolean): void {
  if (element) element.hidden = hidden;
}

export function toggleScreens(options: ToggleScreensOptions = {}): void {
  const { hide = [], show = [] } = options;
  for (const element of hide) setHidden(element, true);
  for (const element of show) setHidden(element, false);
}
