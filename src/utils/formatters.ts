const DAY_NAMES = ['Måndag', 'Tisdag', 'Onsdag', 'Torsdag', 'Fredag', 'Lördag', 'Söndag'];

export function getDayName(dayOfWeek: number): string {
  return DAY_NAMES[dayOfWeek] || '';
}

export function formatTime(time: string | null): string {
  if (!time) return '';
  // time comes as "HH:MM:SS" or "HH:MM", show just HH:MM
  return time.slice(0, 5);
}

export function formatPriceRange(range: string | null): string {
  switch (range) {
    case 'low':
      return '💰';
    case 'medium':
      return '💰💰';
    case 'high':
      return '💰💰💰';
    default:
      return '';
  }
}