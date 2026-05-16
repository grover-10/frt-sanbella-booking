
export type UserStatus = 'ACTIVO' | 'INACTIVO' | 'BLOQUEADO';


export interface User {
  usuarioId: number;
  rolId: String;
  nombre: string;
  apellido: string;
  correo: string;
  tipoDocumentoCodigo: string;
  documento: string;
  telefono: string;
  usuario: string;
  password: string;
  estadoCodigo: string;
  fechaNacimiento: Date | null | undefined;
}

export interface UserItem {
  id: number;
  codigo: string;
  nombre: string;
}

export interface UserResponse {
  list: UserItem[];
  size: number;
}