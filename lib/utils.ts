import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number) {
  return `₹${amount.toFixed(2)}`
}

export function calculateETA(distance: number) {
  return Math.ceil(distance * 3)
}

export function getVehiclePrice(type: string, distance: number) {
  const basePrices: Record<string, number> = {
    bike: 10,
    car: 20,
    auto: 15,
  }

  const rate = basePrices[type.toLowerCase()] || 12

  return distance * rate
}

export function formatDistanceInKm(distance: number) {
  return `${distance.toFixed(1)} km`
}

export function formatTime(minutes: number) {
  if (minutes < 60) {
    return `${minutes} mins`
  }

  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60

  return `${hours}h ${mins}m`
}
