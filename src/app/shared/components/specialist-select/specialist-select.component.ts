import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Specialist } from '../../../core/models/specialist.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { SpecialistAvailability } from '../../../core/models/schedule.model';

@Component({
  selector: 'app-specialist-select',
  imports: [CommonModule, FormsModule],
  templateUrl: './specialist-select.html',
  styleUrl: './specialist-select.css',
})
export class SpecialistSelectComponent {
    /** Solo especialistas con el servicio asignado y estado ACTIVO**/
  @Input({ required: true }) specialists!: SpecialistAvailability[] | undefined;
  @Input() selected = 'CUALQUIERA';
  @Output() specialistSelected = new EventEmitter<any>();
}
