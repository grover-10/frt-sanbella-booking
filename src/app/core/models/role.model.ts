export interface Role {
  id: number;
  codigo: string;
  nombre: string;
}

export interface RolesResponse {
  list: Role[];
  size: number;
}