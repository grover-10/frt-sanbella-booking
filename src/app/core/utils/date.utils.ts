/**
 * Utilidades de fecha para el sistema SANBELLA
 */

/** Límite máximo de reserva: 15 días calendario — HU-OPER-002 */
export const MAX_BOOKING_DAYS_AHEAD = 15;

export function getMaxBookingDate(): Date {
  const d = new Date();
  d.setDate(d.getDate() + MAX_BOOKING_DAYS_AHEAD);
  d.setHours(23, 59, 59, 999);
  return d;
}

export function isDateAvailableForBooking(date: Date): boolean {
  const now  = new Date();
  const max  = getMaxBookingDate();
  now.setHours(0, 0, 0, 0);
  return date >= now && date <= max;
}

/**
 * Comprueba si quedan menos de 2 horas para una cita.
 * Si es así, la anulación suma una falta al cliente — HU-OPER-005.
 */
export function isWithinPenaltyWindow(appointmentDate: Date, appointmentTime: string): boolean {
  const [h, m] = appointmentTime.split(':').map(Number);
  const appt   = new Date(appointmentDate);
  appt.setHours(h, m, 0, 0);
  const diffMs = appt.getTime() - Date.now();
  return diffMs > 0 && diffMs < 2 * 60 * 60 * 1000;
}

export function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m}min`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}min`;
}
