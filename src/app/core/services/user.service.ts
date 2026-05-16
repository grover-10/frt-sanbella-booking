import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RolesResponse } from '../models/role.model';
import { DocumentsResponse } from '../models/document.model';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly api = `${environment.apiUrl}`;

  constructor(private http: HttpClient) { }

  loadRoles(): Observable<RolesResponse> {
    return this.http.get<RolesResponse>(`${this.api}/usuario/init`);
  }
  loadDocuments(): Observable<DocumentsResponse> {
    return this.http.get<RolesResponse>(`${this.api}/comun/loadTipoDocumento`);
  }
}
