import { Component, computed, inject, input, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

import { ButtonDirective } from 'primeng/button';
import { Checkbox } from 'primeng/checkbox';
import { Dialog } from 'primeng/dialog';
import { InputNumber } from 'primeng/inputnumber';
import { InputText } from 'primeng/inputtext';
import { MessageService } from 'primeng/api';
import { MultiSelect } from 'primeng/multiselect';
import { Select } from 'primeng/select';
import { Toast } from 'primeng/toast';

import { Api } from '../../../services/api';
import { EmployeeGroup, EmployeePosition, FieldErrors } from '../../../models/employee.model';
import { ScheduleEmployee, ScheduleVacation, WorkShift } from '../../../models/schedule.model';


interface CalendarDay {
  date: string;
  day: number;
  weekday: number;      // 0 = lunes ... 6 = domingo (igual que el backend)
  label: string;
  weekend: boolean;
  today: boolean;
}

interface EditableDay extends CalendarDay {
  works: boolean;
  start: string;
  hours: number;
  vacation: boolean;
}

const WEEKDAY_LABELS = ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do'];
const MONTH_NAMES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto',
  'septiembre', 'octubre', 'noviembre', 'diciembre'];


@Component({
  selector: 'app-horarios',
  imports: [FormsModule, ButtonDirective, Checkbox, Dialog, InputNumber, InputText, MultiSelect, Select, Toast],
  providers: [MessageService],
  templateUrl: './horarios.html',
  styleUrl: './horarios.scss'
})
export class Horarios implements OnInit {

  readonly groups = input<EmployeeGroup[]>([]);
  readonly positions = input<EmployeePosition[]>([]);

  private readonly api = inject(Api);
  private readonly messageService = inject(MessageService);

  readonly weekdayLabels = WEEKDAY_LABELS;

  readonly month = signal(this.currentMonth());
  readonly employees = signal<ScheduleEmployee[]>([]);
  readonly shifts = signal<WorkShift[]>([]);
  readonly vacations = signal<ScheduleVacation[]>([]);
  readonly loading = signal(false);
  readonly loadError = signal(false);
  readonly saving = signal(false);

  readonly search = signal('');
  readonly unionFilter = signal<string | null>(null);
  readonly positionFilter = signal<number | null>(null);
  readonly statusFilter = signal<'ALL' | 'ACTIVO' | 'INACTIVO'>('ACTIVO');

  // Edición manual (CU-001-006-001)
  readonly editVisible = signal(false);
  readonly editing = signal<ScheduleEmployee | null>(null);
  readonly editErrors = signal<FieldErrors>({});
  editDays: EditableDay[] = [];
  defaultStart = '08:00';
  defaultHours = 8;

  // Asignación aleatoria (flujo 1a)
  readonly randomVisible = signal(false);
  readonly randomErrors = signal<FieldErrors>({});
  random = this.emptyRandom();
  readonly clearVisible = signal(false);


  readonly monthLabel = computed(() => {
    const [year, month] = this.month().split('-').map(Number);
    return `${MONTH_NAMES[month - 1]} ${year}`;
  });

  readonly days = computed<CalendarDay[]>(() => {
    const [year, month] = this.month().split('-').map(Number);
    const total = new Date(year, month, 0).getDate();
    const today = this.toIso(new Date());

    return Array.from({ length: total }, (_, index) => {
      const date = new Date(year, month - 1, index + 1);
      const weekday = (date.getDay() + 6) % 7;
      const iso = this.toIso(date);
      return { date: iso, day: index + 1, weekday, label: WEEKDAY_LABELS[weekday], weekend: weekday >= 5, today: iso === today };
    });
  });

  readonly shiftMap = computed(() => {
    const map = new Map<string, WorkShift>();
    this.shifts().forEach(shift => map.set(`${shift.employee_id}|${shift.fecha}`, shift));
    return map;
  });

  readonly vacationKeys = computed(() => {
    const keys = new Set<string>();

    for (const vacation of this.vacations()) {
      for (const day of this.days()) {
        if (day.date >= vacation.fecha_inicio && day.date <= vacation.fecha_fin) {
          keys.add(`${vacation.employee_id}|${day.date}`);
        }
      }
    }

    return keys;
  });

  readonly filteredEmployees = computed(() => {
    const term = this.search().trim().toLowerCase();

    return this.employees().filter(employee =>
      (!term || `${employee.apellido} ${employee.nombre}`.toLowerCase().includes(term))
      && (this.unionFilter() === null || employee.gremio === this.unionFilter())
      && (this.positionFilter() === null || employee.position?.id === this.positionFilter())
      && (this.statusFilter() === 'ALL' || employee.estado === this.statusFilter())
    );
  });

  readonly hoursByEmployee = computed(() => {
    const totals = new Map<number, number>();
    this.shifts().forEach(shift => totals.set(shift.employee_id, (totals.get(shift.employee_id) ?? 0) + Number(shift.horas)));
    return totals;
  });

  readonly totalMonthShifts = computed(() => this.shifts().length);

  readonly monthShiftCount = computed(() => {
    const visible = new Set(this.filteredEmployees().map(employee => employee.id));
    return this.shifts().filter(shift => visible.has(shift.employee_id)).length;
  });

  readonly unionOptions = computed(() => [
    { label: 'Todos los gremios', value: null },
    ...[...new Set(this.employees().map(employee => employee.gremio).filter((value): value is string => !!value))]
      .sort().map(value => ({ label: value, value }))
  ]);

  readonly positionOptions = computed(() => [
    { label: 'Todos los cargos', value: null },
    ...this.positions().map(position => ({ label: position.nombre, value: position.id }))
  ]);

  readonly statusOptions = [
    { label: 'Activos', value: 'ACTIVO' },
    { label: 'Dados de baja', value: 'INACTIVO' },
    { label: 'Todos los estados', value: 'ALL' }
  ];

  readonly randomEmployeeOptions = computed(() =>
    this.employees()
      .filter(employee => employee.estado === 'ACTIVO')
      .map(employee => ({ label: `${employee.apellido}, ${employee.nombre}`, value: employee.id }))
  );


  ngOnInit(): void {
    void this.load();
  }


  // CU-001-006 Consultar horarios
  async load(): Promise<void> {
    this.loading.set(true);
    this.loadError.set(false);

    try {
      const response = await firstValueFrom(this.api.getScheduleMonth(this.month()));
      this.employees.set(response.employees);
      this.shifts.set(response.shifts);
      this.vacations.set(response.vacations);
    } catch (error) {
      this.loadError.set(true);
      this.showError(this.getApiError(error));
    } finally {
      this.loading.set(false);
    }
  }


  changeMonth(offset: number): void {
    const [year, month] = this.month().split('-').map(Number);
    const date = new Date(year, month - 1 + offset, 1);
    this.month.set(`${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`);
    void this.load();
  }


  goToCurrentMonth(): void {
    this.month.set(this.currentMonth());
    void this.load();
  }


  shiftFor(employeeId: number, date: string): WorkShift | undefined {
    return this.shiftMap().get(`${employeeId}|${date}`);
  }


  onVacation(employeeId: number, date: string): boolean {
    return this.vacationKeys().has(`${employeeId}|${date}`);
  }


  resetFilters(): void {
    this.search.set('');
    this.unionFilter.set(null);
    this.positionFilter.set(null);
    this.statusFilter.set('ACTIVO');
  }


  // ---------------- edición manual ----------------

  openEditor(employee: ScheduleEmployee): void {
    if (employee.estado !== 'ACTIVO') {
      this.showError('Solo se pueden asignar horarios a empleados activos.');
      return;
    }

    this.editing.set(employee);
    this.editErrors.set({});

    this.editDays = this.days().map(day => {
      const shift = this.shiftFor(employee.id, day.date);
      return {
        ...day,
        works: !!shift,
        start: shift?.hora_inicio ?? this.defaultStart,
        hours: shift ? Number(shift.horas) : this.defaultHours,
        vacation: this.onVacation(employee.id, day.date)
      };
    });

    this.editVisible.set(true);
  }


  applyDefault(mode: 'weekdays' | 'all' | 'clear'): void {
    for (const day of this.editDays) {
      if (day.vacation) continue;

      if (mode === 'clear') {
        day.works = false;
      } else if (mode === 'all' || !day.weekend) {
        day.works = true;
        day.start = this.defaultStart;
        day.hours = this.defaultHours;
      }
    }
  }


  endTime(day: EditableDay): string {
    if (!day.start || !day.hours) return '';
    const [hour, minute] = day.start.split(':').map(Number);
    const total = hour * 60 + minute + Math.round(day.hours * 60);
    const end = `${String(Math.floor(total / 60) % 24).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
    return total >= 1440 ? `${end} (+1)` : end;
  }


  get editHours(): number {
    return this.editDays.filter(day => day.works).reduce((sum, day) => sum + (Number(day.hours) || 0), 0);
  }


  async saveSchedule(): Promise<void> {
    const employee = this.editing();
    if (!employee) return;

    this.saving.set(true);
    this.editErrors.set({});

    try {
      await firstValueFrom(this.api.saveEmployeeSchedule(
        employee.id,
        this.month(),
        this.editDays
          .filter(day => day.works && !day.vacation)
          .map(day => ({ fecha: day.date, hora_inicio: day.start, horas: Number(day.hours) }))
      ));

      this.editVisible.set(false);
      await this.load();
      this.showSuccess(`Horarios de ${employee.apellido}, ${employee.nombre} guardados.`);

    } catch (error) {
      if (error instanceof HttpErrorResponse && error.error?.errors) {
        this.editErrors.set(error.error.errors);
      }
      this.showError(this.getApiError(error));

    } finally {
      this.saving.set(false);
    }
  }


  // ---------------- asignación aleatoria ----------------

  openRandom(): void {
    this.random = this.emptyRandom();
    this.randomErrors.set({});
    this.randomVisible.set(true);
  }


  allRandomSelected(): boolean {
    const options = this.randomEmployeeOptions();
    return options.length > 0 && this.random.empleados.length === options.length;
  }


  toggleAllRandomEmployees(): void {
    this.random.empleados = this.allRandomSelected()
      ? []
      : this.randomEmployeeOptions().map(option => option.value);
  }


  toggleWeekday(weekday: number): void {
    const days = this.random.dias_semana;
    this.random.dias_semana = days.includes(weekday) ? days.filter(day => day !== weekday) : [...days, weekday].sort();
    this.random.dias_por_semana = Math.min(this.random.dias_por_semana, Math.max(this.random.dias_semana.length, 1));
  }


  async createRandom(): Promise<void> {
    this.saving.set(true);
    this.randomErrors.set({});

    try {
      const result = await firstValueFrom(this.api.createRandomSchedule({ ...this.random, mes: this.month() }));
      this.randomVisible.set(false);
      await this.load();
      this.showSuccess(`Se generaron ${result.created} horarios para ${result.employees} empleados.`);

    } catch (error) {
      if (error instanceof HttpErrorResponse && error.error?.errors) {
        this.randomErrors.set(error.error.errors);
      }
      this.showError(this.getApiError(error));

    } finally {
      this.saving.set(false);
    }
  }


  // ---------------- limpiar mes ----------------

  async clearMonth(): Promise<void> {
    this.saving.set(true);

    try {
      const result = await firstValueFrom(this.api.clearScheduleMonth(this.month()));
      this.clearVisible.set(false);
      await this.load();
      this.showSuccess(result.eliminados
        ? `Se eliminaron ${result.eliminados} horarios de ${this.monthLabel()}.`
        : `No había horarios cargados en ${this.monthLabel()}.`);

    } catch (error) {
      this.showError(this.getApiError(error));

    } finally {
      this.saving.set(false);
    }
  }


  // ---------------- auxiliares ----------------

  private emptyRandom() {
    return {
      empleados: [] as number[],
      dias_semana: [0, 1, 2, 3, 4],
      dias_por_semana: 5,
      horas: 8,
      hora_inicio: '08:00',
      reemplazar: true
    };
  }

  private currentMonth(): string {
    const today = new Date();
    return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;
  }

  private toIso(date: Date): string {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  }

  private showSuccess(detail: string): void {
    this.messageService.add({ severity: 'success', summary: 'Correcto', detail, life: 3000 });
  }

  private showError(detail: string): void {
    this.messageService.add({ severity: 'error', summary: 'Error', detail, life: 4500 });
  }

  private getApiError(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      if (error.status === 0) return 'No se pudo conectar con el servidor. Intentá nuevamente.';
      if (error.error?.errors) {
        const first = Object.entries(error.error.errors)[0];
        if (first) return `${error.error.detail ?? 'Revisá los datos.'} ${first[1]}`;
      }
      if (error.error?.detail) return error.error.detail;
    }
    return 'Ocurrió un error inesperado.';
  }
}
