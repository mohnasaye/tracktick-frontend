import {clsx} from 'clsx';
import {twMerge} from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

/**
 * Pure function to extract initials from a name
 * @param {string} name - Full name string
 * @returns {string} - Initials (e.g., "MA" for "Mohamed Nashat Ayesh")
 */
export const getInitials = (name) => {
  if (!name || typeof name !== 'string') return 'GS'; // Default initials for Growth Sales

  const names = name.trim().split(' ').filter(Boolean);

  if (names.length === 0) return 'GS';
  if (names.length === 1) return names[0].charAt(0).toUpperCase();
  if (names.length === 2) {
    return (names[0].charAt(0) + names[1].charAt(0)).toUpperCase();
  }

  // For names with 3 or more parts, take first letter of first and last name only
  return (names[0].charAt(0) + names[names.length - 1].charAt(0)).toUpperCase();
};
