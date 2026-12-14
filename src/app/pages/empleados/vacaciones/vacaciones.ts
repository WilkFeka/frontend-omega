import { Component, computed, inject, input, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

import { ButtonDirective } from 'primeng/button';
import { DatePicker } from 'primeng/datepicker';
import { Dialog } from 'primeng/dialog';
import { InputNumber } from 'primeng/inputnumber';
import { InputText } from 'primeng/inputtext';
import { MessageService } from 'primeng/api';
import { Select } from 'primeng/select';
import { TableModule } from 'primeng/table';
import { Tag } from 'primeng/tag';
import { Textarea } from 'primeng/textarea';
import { Toast } from 'primeng/toast';

import { Api } from '../../../services/api';
import { Employee, FieldErrors } from '../../../models/employee.model';
import { VacationAction, VacationRequest, VacationStatus } from '../../../models/vacation.model';


type TagSeverity = 'success' | 'info' | 'warn' | 'danger' | 'secondary';

interface VacationForm {
  employee_id: number | null;
  fecha_inicio: string;
  fecha_fin: string;
  observaciones: string;
}


@Component({
  selector: 'app-vacaciones',
  imports: [
    FormsModule,
    ButtonDirective,
    DatePicker,
    Dialog,
    InputNumber,
    InputText,
    Select,
    TableModule,
    Tag,
    Textarea,
    Toast
  ],
  providers: [MessageService],
  templateUrl: './vacaciones.html',
  styleUrl: './vacaciones.scss'
})
export class Vacaciones implements OnInit {

  /** Empleados de la empresa, provistos por la página de Empleados. */
  readonly employees = input<Employee[]>([]);

  private readonly api = inject(Api);
  private readonly messageService = inject(MessageService);

  readonly requests = signal<VacationRequest[]>([]);
  readonly loading = signal(false);
  readonly loadError = signal(false);
  readonly saving = signal(false);

  readonly search = signal('');
  readonly statusFilter = signal<VacationStatus | null>('PENDIENTE');

  readonly createVisible = signal(false);
  readonly detailVisible = signal(false);
  readonly selected = signal<VacationRequest | null>(null);
  readonly rejecting = signal(false);
  readonly fieldErrors = signal<FieldErrors>({});

  form: VacationForm = this.emptyForm();
  rejectReason = '';
  assignedDays: number | null = null;

  readonly statusOptions = [
    { label: 'Todos los estados', value: null },
    { label: 'Pendientes', value: 'PENDIENTE' },
    { label: 'Aprobadas', value: 'APROBADA' },
    { label: 'Rechazadas', value: 'RECHAZADA' },
    { label: 'Canceladas', value: 'CANCELADA' }
  ];

  readonly employeeOptions = computed(() =>
    this.employees()
      .filter(employee => employee.estado === 'ACTIVO')
      .map(employee => ({ label: `${employee.apellido}, ${employee.nombre}`, value: employee.id }))
  );

  readonly counts = computed(() => {
    const counts: Record<VacationStatus, number> = { PENDIENTE: 0, APROBADA: 0, RECHAZADA: 0, CANCELADA: 0 };
    this.requests().forEach(request => counts[request.estado]++);
    return counts;
  });

  readonly filteredRequests = computed(() => {
    const term = this.search().trim().toLowerCase();
    const status = this.statusFilter();

    return this.requests().filter(request => {
      const name = `${request.employee.apellido} ${request.employee.nombre}`.toLowerCase();
      return (!term || name.includes(term)) && (status === null || request.estado === status);
    });
  });

  private readonly formStart = signal('');
  private readonly formEnd = signal('');
  readonly requestedDays = computed(() => this.countDays(this.formStart(), this.formEnd()));
  readonly minEndDate = computed(() => this.formStart() ? new Date(`${this.formStart()}T00:00:00`) : null);


  ngOnInit(): void {
    void this.loadRequests();
  }


  // CU-001-005 Consultar solicitud vacaciones
  async loadRequests(): Promise<void> {
    this.loading.set(true);
    this.loadError.set(false);

    try {
      const response = await firstValueFrom(this.api.getVacationRequests());
      this.requests.set(response.requests);
    } catch (error) {
      this.loadError.set(true);
      this.showError(this.getApiError(error));
    } finally {
      this.loading.set(false);
    }
  }


  openCreate(): void {
    this.form = this.emptyForm();
    this.formStart.set('');
    this.formEnd.set('');
    this.fieldErrors.set({});
    this.createVisible.set(true);
  }


  setFormDate(field: 'fecha_inicio' | 'fecha_fin', value: string | null): void {
    this.form[field] = value ?? '';
    (field === 'fecha_inicio' ? this.formStart : this.formEnd).set(value ?? '');
    this.clearFieldError(field);
  }


  async createRequest(): Promise<void> {
    this.saving.set(true);

    try {
      const created = await firstValueFrom(this.api.createVacationRequest({
        employee_id: this.form.employee_id ?? 0,
        fecha_inicio: this.form.fecha_inicio,
        fecha_fin: this.form.fecha_fin,
        observaciones: this.form.observaciones.trim()
      }));

      this.createVisible.set(false);
      this.statusFilter.set('PENDIENTE');
      await this.loadRequests();
      this.showSuccess(`Solicitud registrada por ${created.dias} días.`);

    } catch (error) {
      if (error instanceof HttpErrorResponse && error.error?.errors) {
        this.fieldErrors.set(error.error.errors);
      }
      this.showError(this.getApiError(error));

    } finally {
      this.saving.set(false);
    }
  }


  async openDetail(request: VacationRequest): Promise<void> {
    this.rejecting.set(false);
    this.rejectReason = '';
    this.selected.set(request);
    this.assignedDays = null;
    this.detailVisible.set(true);

    try {
      const detail = await firstValueFrom(this.api.getVacationRequest(request.id));
      this.selected.set(detail);
      this.assignedDays = detail.saldo?.dias_asignados ?? null;
    } catch (error) {
      this.showError(this.getApiError(error));
    }
  }


  // CU-001-005-001 Aceptar/rechazar solicitud de vacaciones
  startReject(): void {
    this.rejectReason = '';
    this.rejecting.set(true);
  }


  async resolve(action: VacationAction): Promise<void> {
    const request = this.selected();

    if (!request) {
      return;
    }

    if (action === 'rechazar' && !this.rejectReason.trim()) {
      this.showError('Ingresá el motivo del rechazo.');
      return;
    }

    this.saving.set(true);

    try {
      const updated = await firstValueFrom(
        this.api.resolveVacationRequest(request.id, action, this.rejectReason.trim() || undefined)
      );

      this.detailVisible.set(false);
      await this.loadRequests();

      const messages: Record<VacationAction, string> = {
        aprobar: `Solicitud aprobada. Saldo disponible: ${updated.saldo?.dias_disponibles ?? '-'} días.`,
        rechazar: 'Solicitud rechazada.',
        cancelar: 'Solicitud cancelada.'
      };
      this.showSuccess(messages[action]);

    } catch (error) {
      this.showError(this.getApiError(error));

    } finally {
      this.saving.set(false);
    }
  }


  async saveAssignedDays(): Promise<void> {
    const request = this.selected();

    if (!request?.saldo || this.assignedDays === null) {
      return;
    }

    this.saving.set(true);

    try {
      const saldo = await firstValueFrom(
        this.api.updateVacationBalance(request.employee.id, request.saldo.anio, this.assignedDays)
      );
      this.selected.set({ ...request, saldo });
      this.showSuccess('Días asignados actualizados.');
    } catch (error) {
      this.showError(this.getApiError(error));
    } finally {
      this.saving.set(false);
    }
  }


  resetFilters(): void {
    this.search.set('');
    this.statusFilter.set(null);
  }


  fieldError(field: string): string | null {
    return this.fieldErrors()[field] ?? null;
  }


  clearFieldError(field: string): void {
    const { [field]: _removed, ...rest } = this.fieldErrors();
    this.fieldErrors.set(rest);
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


  formatDateTime(value: string | null): string {
    return value ? new Date(value).toLocaleString('es-AR', { dateStyle: 'short', timeStyle: 'short' }) : '-';
  }


  private countDays(start: string, end: string): number {
    if (!start || !end) {
      return 0;
    }

    const diff = (Date.parse(end) - Date.parse(start)) / 86_400_000;
    return diff >= 0 ? Math.round(diff) + 1 : 0;
  }


  private emptyForm(): VacationForm {
    return { employee_id: null, fecha_inicio: '', fecha_fin: '', observaciones: '' };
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
      if (error.error?.detail) return error.error.detail;
    }
    return 'Ocurrió un error inesperado.';
  }
}
