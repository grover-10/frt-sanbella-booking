import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { ScheduleResponse, ScheduleSlot } from '../../../core/models/schedule.model';

@Component({
  selector: 'app-time-picker',
  imports: [CommonModule],
  templateUrl: './time-picker.html',
  styleUrl: './time-picker.css',
})
export class TimePickerComponent {

  @Input({ required: true }) slots: ScheduleSlot[] | undefined = [];
  @Input() selected?: ScheduleSlot;
  @Output() slotSelected = new EventEmitter<ScheduleSlot>();
}
