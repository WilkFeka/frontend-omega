import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

import { ButtonDirective } from 'primeng/button';
import { DatePicker } from 'primeng/datepicker';
import { Dialog } from 'primeng/dialog';
import { MessageService } from 'primeng/api';
import { Tag } from 'primeng/tag';
import { Textarea } from 'primeng/textarea';
import { Toast } from 'primeng/toast';

import { Api } from '../../services/api';
import { PortalSchedule, PortalSummary } from '../../models/portal.model';
import { VacationRequest, VacationStatus } from '../../models/vacation.model';
import { FieldErrors } from '../../models/employee.model';

type TagSeverity = 'success' | 'warn' | 'danger' | 'secondary';

interface PortalDay {
  date: string;
  label: string;
  shift: string | null;
  hours: number;
  vacation: boolean;
  weekend: boolean;
  today: boolean;
}

const WEEKDAYS = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
const MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto',
  'septiembre', 'octubre', 'noviembre', 'diciembre'];


/**
 * Portal del empleado (RF-26): el empleado vinculado a su usuario consulta
 * sus datos, su saldo, sus solicitudes de vacaciones y sus horarios.
 */
@Component({
  selector: 'app-portal',
  imports: [FormsModule, ButtonDirective, DatePicker, Dialog, Tag, Textarea, Toast],
  providers: [MessageService],
  templateUrl: './portal.html',
  styleUrl: './portal.scss'
})
export class Portal implements OnInit {

  private readonly api = inject(Api);
  private readonly messageService = inject(MessageService);

  readonly summary = signal<PortalSummary | null>(null);
  readonly schedule = signal<PortalSchedule | null>(null);
  readonly loading = signal(true);
  readonly notLinked = signal('');
  readonly loadError = signal(false);
  readonly scheduleLoading = signal(false);
  readonly month = signal(this.currentMonth());

  readonly requestVisible = signal(false);
  readonly cancelTarget = signal<VacationRequest | null>(null);
  readonly saving = signal(false);
  readonly errors = signal<FieldErrors>({});
  readonly formStart = signal('');
  readonly formEnd = signal('');
  observaciones = '';

  readonly today = this.toIso(new Date());
  readonly minStartDate = new Date();
  readonly minEndDate = computed(() => this.formStart() ? new Date(`${this.formStart()}T00:00:00`) : this.minStartDate);
  readonly requestedDays = computed(() => this.countDays(this.formStart(), this.formEnd()));

  readonly pendingCount = computed(() =>
    this.summary()?.solicitudes.filter(item => item.estado === 'PENDIENTE').length ?? 0);

  readonly monthLabel = computed(() => {
    const [year, month] = this.month().split('-').map(Number);
    return `${MONTHS[month - 1]} ${year}`;
  });

  // Días del mes con horario o vacaciones (los francos no se listan)
  readonly days = computed<PortalDay[]>(() => {
    const data = this.schedule();

    if (!data) {
      return [];
    }

    const shifts = new Map(data.shifts.map(shift => [shift.fecha, shift]));
    const [year, month] = this.month().split('-').map(Number);
    const last = new Date(year, month, 0).getDate();
    const result: PortalDay[] = [];

    for (let day = 1; day <= last; day++) {
      const date = new Date(year, month - 1, day);
      const iso = this.toIso(date);
      const shift = shifts.get(iso);
      const vacation = data.vacations.some(item => item.fecha_inicio <= iso && iso <= item.fecha_fin);

      if (!shift && !vacation) {
        continue;
      }

      result.push({
        date: iso,
        label: `${WEEKDAYS[date.getDay()]} ${day}`,
        shift: shift ? `${shift.hora_inicio} a ${shift.hora_fin}${shift.termina_al_dia_siguiente ? ' (+1)' : ''}` : null,
        hours: shift ? Number(shift.horas) : 0,
        vacation,
        weekend: date.getDay() === 0 || date.getDay() === 6,
        today: iso === this.today
      });
    }

    return result;
  });

  readonly monthHours = computed(() => this.days().reduce((total, day) => total + day.hours, 0));


  ngOnInit(): void {
    void this.load();
    void this.loadSchedule();
  }


  async load(): Promise<void> {
    this.loading.set(true);
    this.loadError.set(false);

    try {
      this.summary.set(await firstValueFrom(this.api.getPortal()));
      this.notLinked.set('');
    } catch (error) {
      if (error instanceof HttpErrorResponse && error.status === 404) {
        this.notLinked.set(error.error?.detail ?? 'Tu usuario no está vinculado a un empleado.');
      } else {
        this.loadError.set(true);
        this.showError(this.getApiError(error));
      }
    } finally {
      this.loading.set(false);
    }
  }


  async loadSchedule(): Promise<void> {
    this.scheduleLoading.set(true);

    try {
      this.schedule.set(await firstValueFrom(this.api.getPortalSchedule(this.month())));
    } catch {
      this.schedule.set(null);
    } finally {
      this.scheduleLoading.set(false);
    }
  }


  changeMonth(offset: number): void {
    const [year, month] = this.month().split('-').map(Number);
    const date = new Date(year, month - 1 + offset, 1);
    this.month.set(`${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`);
    void this.loadSchedule();
  }


  openRequest(): void {
    this.formStart.set('');
    this.formEnd.set('');
    this.observaciones = '';
    this.errors.set({});
    this.requestVisible.set(true);
  }


  async sendRequest(): Promise<void> {
    const errors: FieldErrors = {};

    if (!this.formStart()) {
      errors['fecha_inicio'] = 'Elegí la fecha de inicio.';
    }

    if (!this.formEnd()) {
      errors['fecha_fin'] = 'Elegí la fecha de finalización.';
    }

    this.errors.set(errors);

    if (Object.keys(errors).length) {
      return;
    }

    this.saving.set(true);

    try {
      const created = await firstValueFrom(this.api.createPortalVacation({
        fecha_inicio: this.formStart(),
        fecha_fin: this.formEnd(),
        observaciones: this.observaciones.trim()
      }));

      this.requestVisible.set(false);
      await this.load();
      this.showSuccess(`Solicitud enviada por ${created.dias} días. Vas a ver acá cuando se apruebe o rechace.`);

    } catch (error) {
      if (error instanceof HttpErrorResponse && error.error?.errors) {
        this.errors.set(error.error.errors);
      }
      this.showError(this.getApiError(error));

    } finally {
      this.saving.set(false);
    }
  }


  async cancelRequest(): Promise<void> {
    const target = this.cancelTarget();

    if (!target) {
      return;
    }

    this.saving.set(true);

    try {
      await firstValueFrom(this.api.cancelPortalVacation(target.id));
      this.cancelTarget.set(null);
      await this.load();
      this.showSuccess('Solicitud cancelada.');
    } catch (error) {
      this.showError(this.getApiError(error));
    } finally {
      this.saving.set(false);
    }
  }


  setDate(field: 'start' | 'end', value: string | null): void {
    const target = field === 'start' ? this.formStart : this.formEnd;
    target.set(value ?? '');
    this.errors.set({});

    if (field === 'start' && this.formEnd() && this.formEnd() < this.formStart()) {
      this.formEnd.set('');
    }
  }


  statusLabel(status: VacationStatus): string {
    return { PENDIENTE: 'Pendiente', APROBADA: 'Aprobada', RECHAZADA: 'Rechazada', CANCELADA: 'Cancelada' }[status];
  }


  statusSeverity(status: VacationStatus): TagSeverity {
    return ({ PENDIENTE: 'warn', APROBADA: 'success', RECHAZADA: 'danger', CANCELADA: 'secondary' } as const)[status];
  }


  formatDate(date: string | null | undefined): string {
    if (!date) {
      return '-';
    }

    const [year, month, day] = date.slice(0, 10).split('-');
    return `${day}/${month}/${year}`;
  }


  private countDays(start: string, end: string): number {
    if (!start || !end) {
      return 0;
    }

    const diff = (Date.parse(end) - Date.parse(start)) / 86_400_000;
    return diff >= 0 ? Math.round(diff) + 1 : 0;
  }

  private currentMonth(): string {
    const today = new Date();
    return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;
  }

  private toIso(date: Date): string {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  }

  private showSuccess(detail: string): void {
    this.messageService.add({ severity: 'success', summary: 'Correcto', detail, life: 3500 });
  }

  private showError(detail: string): void {
    this.messageService.add({ severity: 'error', summary: 'Error', detail, life: 4500 });
  }

  private getApiError(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      if (error.status === 0) {
        return 'No se pudo conectar con el servidor.';
      }
      return error.error?.detail ?? 'Ocurrió un error inesperado.';
    }
    return 'Ocurrió un error inesperado.';
  }
}
