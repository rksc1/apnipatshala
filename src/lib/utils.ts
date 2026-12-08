import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatINR(amount: number, maximumFractionDigits = 0): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits,
    minimumFractionDigits: 0,
  }).format(amount);
}

export function formatNumberIN(value: number, maximumFractionDigits = 0): string {
  return new Intl.NumberFormat("en-IN", {
    maximumFractionDigits,
  }).format(value);
}
