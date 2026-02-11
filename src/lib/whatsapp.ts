import { WHATSAPP_NUMBER } from './constants';
import { Car } from '@/types/fleet';

export function getCarWhatsAppUrl(car: Car): string {
  const message = `Hi! I'm interested in the ${car.name} ${car.year} (AED ${car.pricing.ourPrice.toLocaleString()}/day) from DriveForLessDubai.com. Could you confirm availability for my dates?`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function getGenericWhatsAppUrl(): string {
  const message = "Hi! I'm browsing DriveForLessDubai.com and would like to know more about your available cars.";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
