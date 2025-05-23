import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function toTitleCase(str: string): string {
  return str.replace(/\b\w+/g, function(txt) {
    return txt.charAt(0).toUpperCase() + txt.slice(1).toLowerCase();
  });
}

export function isWithinLastCoupleWeeks(dateString: string) {
  const oneWeekAgo = new Date(Date.now() - 14 * 24 * 60 * 60 * 1000);
  const date = new Date(dateString);
  return date >= oneWeekAgo;
}