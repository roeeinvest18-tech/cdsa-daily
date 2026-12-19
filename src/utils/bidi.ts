const HEBREW_RE = /[\u0590-\u05FF]/;

export function hasHebrew(text: string): boolean {
  return HEBREW_RE.test(text);
}

export function getTextDir(text: string): 'rtl' | 'ltr' {
  return hasHebrew(text) ? 'rtl' : 'ltr';
}

export function getLocalDateString(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function addDaysToDateString(dateStr: string, days: number): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + days);
  return getLocalDateString(dt);
}

export function getYesterdayDateString(todayStr: string): string {
  return addDaysToDateString(todayStr, -1);
}

export function getDayOfWeek(dateStr: string): number {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d).getDay();
}

export function isShabbatDate(dateStr: string): boolean {
  return getDayOfWeek(dateStr) === 6;
}
