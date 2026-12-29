export function setHidden(element, hidden) {
  if (element) element.hidden = hidden;
}

export function toggleScreens({ hide = [], show = [] } = {}) {
  for (const element of hide) setHidden(element, true);
  for (const element of show) setHidden(element, false);
}
