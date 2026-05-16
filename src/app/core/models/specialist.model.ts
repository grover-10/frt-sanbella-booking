export interface Specialist {
  id: number;
  codigo: string;
  nombre: string;
}

export interface SpecialistResponse<T> {
  list: Specialist[];
  size: number;
}