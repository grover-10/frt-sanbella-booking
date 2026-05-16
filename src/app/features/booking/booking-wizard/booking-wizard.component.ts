import { Component, inject, signal } from '@angular/core';
import { Service } from '../../../core/models/service.model';
import { Specialist, SpecialistResponse } from '../../../core/models/specialist.model';
import { Booking } from '../../../core/services/booking.service';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CalendarComponent } from '../../../shared/components/calendar/calendar.component';
import { TimePickerComponent } from '../../../shared/components/time-picker/time-picker.component';
import { SpecialistSelectComponent } from '../../../shared/components/specialist-select/specialist-select.component';
import { ScheduleRequest, ScheduleResponse, ScheduleSlot, SpecialistAvailability } from '../../../core/models/schedule.model';
import { AppointmentRequest } from '../../../core/models/appointment.model';
import { Router, RouterModule } from '@angular/router';

type Step = 'servicio' | 'fecha' | 'especialista' | 'datos' | 'resumen';

@Component({
  selector: 'app-booking-wizard',
  imports: [ReactiveFormsModule, CalendarComponent, TimePickerComponent, SpecialistSelectComponent, RouterModule],
  templateUrl: './booking-wizard.html',
  styleUrl: './booking-wizard.css',
})

export class BookingWizardComponent {

  private router = inject(Router);
  private fb = inject(FormBuilder);


  currentStep = signal<Step>('servicio');
  services = signal<Service[]>([]);
  specialists = signal<SpecialistAvailability[] | undefined>(undefined);
  slots = signal<ScheduleResponse | undefined>(undefined);
  selectedService = signal<Service | undefined>(undefined);
  selectedSpecialistId = signal<string | undefined>(undefined);
  selectedDate = signal<Date | undefined>(undefined);
  selectedSlot = signal<ScheduleSlot | undefined>(undefined);
  readonly steps: Step[] = ['servicio', 'fecha', 'especialista', 'datos', 'resumen'];
  private booking = inject(Booking);

  guestForm = this.fb.group({
    nombres: ['', Validators.required],
    apellidos: ['', Validators.required],
    celular: ['', Validators.required],
    correo: ['', [Validators.required, Validators.email]],
    codigo: ['', Validators.required],
  });

  ngOnInit() {
    this.booking.loadServices().subscribe(s => {
      this.services.set(s.elements)
    })
  }

  isDone(step: Step): boolean {
    const order = this.steps.indexOf(step);
    return order < this.steps.indexOf(this.currentStep());
  }

  goTo(step: Step) { this.currentStep.set(step); }

  stepLabel(s: Step): Record<Step, string> {
    return { servicio: 'Servicio', especialista: 'Especialista', fecha: 'Fecha', datos: 'Datos', resumen: 'Resumen' }
  }

  selectService(s: Service) {
    this.selectedService.set(s);
    //this.specialists.set({list: [{id: 1, codigo: '1', nombre: 'Grover Bengie Velasque Aguero'}], size: 9})
    const params = `servicioId=${s.servicioId}`;
    /** 
     this.booking.loadSpecialist(params).subscribe(response => {
      this.specialists.set(response)
    })
    */

  }

  onDateSelected(d: Date) {
    this.selectedDate.set(d);
    this.loadSlots();
  }

  loadSpecialist(slot: ScheduleSlot) {
    this.specialists.set(slot.especialistas)
  }

  loadSlots() {
    if (!this.selectedDate()) return;
    const payload: ScheduleRequest = {
      servicioId: this.selectedService()?.servicioId,
      fecha: this.selectedDate()?.toISOString().split('T')[0]
    }
    this.booking.findSchedule(payload).subscribe(s => {
      this.slots.set(s)
    })
  }

  confirm() {
    const payload: AppointmentRequest = {
      usuarioServicioId: Number(this.selectedService()?.servicioId),
      fecha:  new Date(`${this.selectedDate()?.toISOString().split('T')[0]}T${this.selectedSlot()?.hora.toString()}:00`).toISOString(),
      usuarioId: '',
      observacion: '',
      invitadoNombre: String(this.guestForm.value.nombres),
      invitadoApellido: String(this.guestForm.value.apellidos),
      invitadoTelefono: String(this.guestForm.value.celular),
      invitadoCorreo: String(this.guestForm.value.correo),
    };
    
    this.booking.registerAppointment(payload).subscribe(() => {
      this.router.navigate(['/booking/confirmation'])
    })
  }
}
