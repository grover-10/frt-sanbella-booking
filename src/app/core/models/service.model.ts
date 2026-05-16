export interface Service {
  servicioId: string;
  categoriaId: number;
  categoriaNombre: string;
  nombre: string;
  descripcion: string;
  tarifa: number;
  duracion: number;
  tiempoTolerancia: number;
  habilitado: boolean;
}

export interface ServiceResponse<T> {
  elements: Service[];
  start: number;
  limit: number;
  totalCount: number;
}