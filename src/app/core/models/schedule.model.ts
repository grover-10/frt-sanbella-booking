export interface ScheduleRequest {
  servicioId: string | undefined;
  fecha: string | undefined;
}

export interface SpecialistAvailability {
  usuarioServicioId: number;
  especialistaId: number;
  especialistaNombre: string;
  especialistaApellido: string;
  disponible: boolean;
}

export interface ScheduleSlot {
  hora: string;
  especialistas: SpecialistAvailability[];
}

export interface ScheduleResponse {
  horario: ScheduleSlot[];
}