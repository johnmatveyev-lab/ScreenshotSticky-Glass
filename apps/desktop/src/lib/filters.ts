export type FilterState = {
  brightness: number;
  contrast: number;
  saturate: number;
  blur: number;
};

export function defaultFilters(): FilterState {
  return {
    brightness: 100,
    contrast: 100,
    saturate: 100,
    blur: 0,
  };
}

export function autoEnhance(filters: FilterState): FilterState {
  return {
    brightness: clampFilter(filters.brightness + 6, 40, 160),
    contrast: clampFilter(filters.contrast + 12, 40, 180),
    saturate: clampFilter(filters.saturate + 10, 0, 200),
    blur: filters.blur,
  };
}

export function filterCss(filters: FilterState): string {
  return [
    `brightness(${filters.brightness}%)`,
    `contrast(${filters.contrast}%)`,
    `saturate(${filters.saturate}%)`,
    `blur(${filters.blur}px)`,
  ].join(" ");
}

export function suggestCaption(input: {
  width: number;
  height: number;
  createdAt: number;
}): string {
  const hour = new Date(input.createdAt).getHours();
  let light = "Afternoon";
  if (hour < 6) light = "Night";
  else if (hour < 8 || hour >= 18) light = "Golden hour";
  else if (hour < 12) light = "Morning";
  return `${light} capture · ${Math.round(input.width)}×${Math.round(input.height)}`;
}

function clampFilter(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}
