import { Component, computed, EventEmitter, Input, Output, signal } from '@angular/core';
import { isDateAvailableForBooking } from '../../../core/utils/date.utils';

@Component({
  selector: 'app-calendar',
  imports: [],
  templateUrl: './calendar.html',
  styleUrl: './calendar.css',
})
export class CalendarComponent {

  @Input() selectedDate?: Date;
  @Output() dateSelected = new EventEmitter<Date>();

  readonly DAYS = ['Do','Lu','Ma','Mi','Ju','Vi','Sa'];
  viewYear  = signal(new Date().getFullYear());
  viewMonth = signal(new Date().getMonth());

  monthLabel = computed(() => {
    return new Date(this.viewYear(), this.viewMonth(), 1)
      .toLocaleDateString('es-PE', { month: 'long', year: 'numeric' });
  });

  blanks = computed(() => {
    const d = new Date(this.viewYear(), this.viewMonth(), 1).getDay();
    return Array(d).fill(null);
  });

  daysInMonth = computed(() => {
    const count = new Date(this.viewYear(), this.viewMonth() + 1, 0).getDate();
    return Array.from({ length: count }, (_, i) =>
      new Date(this.viewYear(), this.viewMonth(), i + 1)
    );
  });

  ngOnInit() {
    if (this.selectedDate) {
      this.viewYear.set(this.selectedDate.getFullYear());
      this.viewMonth.set(this.selectedDate.getMonth());
    }
  }

  isAvailable(date: Date): boolean { return isDateAvailableForBooking(date); }
  isSelected(date: Date): boolean  {
    return !!this.selectedDate &&
      date.toDateString() === this.selectedDate.toDateString();
  }

  select(date: Date): void { this.dateSelected.emit(date); }

  prevMonth(): void {
    if (this.viewMonth() === 0) { this.viewMonth.set(11); this.viewYear.update(y => y - 1); }
    else this.viewMonth.update(m => m - 1);
  }
  nextMonth(): void {
    if (this.viewMonth() === 11) { this.viewMonth.set(0); this.viewYear.update(y => y + 1); }
    else this.viewMonth.update(m => m + 1);
  }
}
