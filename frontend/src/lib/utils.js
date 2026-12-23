import {clsx} from "clsx";
import {twMerge} from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export const sanitizeInput = (input) => {
  // Neutralize dangerous prefixes by prepending a single quote
  return input.replace(/^[=+\-@]/, "'");
};