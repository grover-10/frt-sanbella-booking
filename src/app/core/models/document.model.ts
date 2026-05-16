export interface DocumentType {
  id: number;
  codigo: string;
  nombre: string;
}

export interface DocumentsResponse {
  list: DocumentType[];
  size: number;
}