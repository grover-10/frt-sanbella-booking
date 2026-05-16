import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Service, ServiceResponse } from '../models/service.model';
import { Observable } from 'rxjs';
import { Specialist, SpecialistResponse } from '../models/specialist.model';
import { ScheduleRequest, ScheduleResponse } from '../models/schedule.model';
import { AppointmentRequest } from '../models/appointment.model';

@Injectable({
  providedIn: 'root',
})
export class Booking {

  private readonly api = `${environment.apiUrl}`;

  constructor(private http: HttpClient) { }

  loadServices(): Observable<ServiceResponse<Service>> {
    return this.http.get<ServiceResponse<Service>>(`${this.api}/load`);
  }

  loadSpecialist(params: string): Observable<SpecialistResponse<Specialist>> {
    return this.http.get<SpecialistResponse<Specialist>>(`${this.api}/loadEspecialista?${params}`);
  }

  findSchedule(payload: ScheduleRequest): Observable<ScheduleResponse> {
    return this.http.post<ScheduleResponse>(`${this.api}/findDisponibilidad`, payload);
  }

  registerAppointment(payload: AppointmentRequest): Observable<ScheduleResponse>{
    return this.http.post<ScheduleResponse>(`${this.api}/saveOrUpdateReserva`, payload);
  }
}
