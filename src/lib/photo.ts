export function photo(id: string) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&h=1600&q=75`;
}

export const overlayFor = {
  night: "rgba(8, 8, 14, 0.32)",
  day: "rgba(255, 248, 240, 0.22)",
  amoled: "rgba(0, 0, 0, 0.55)",
  glass: "rgba(16, 12, 28, 0.28)",
} as const;
