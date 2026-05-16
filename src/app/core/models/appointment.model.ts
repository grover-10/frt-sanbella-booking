export interface AppointmentRequest {
  usuarioId: string;
  usuarioServicioId: number;
  fecha: string;
  observacion: string;
  invitadoNombre: string;
  invitadoApellido: string;
  invitadoTelefono: string;
  invitadoCorreo: string;
}