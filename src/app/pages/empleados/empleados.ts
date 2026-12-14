import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

import { ButtonDirective } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { DatePicker } from 'primeng/datepicker';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { InputText } from 'primeng/inputtext';
import { ConfirmationService, MessageService } from 'primeng/api';
import { TableModule } from 'primeng/table';
import { ToastModule } from 'primeng/toast';
import { Select } from 'primeng/select';
import { TabsModule } from 'primeng/tabs';

import { Api } from '../../services/api';

import {
  CreateEmployeeRequest,
  Employee,
  EmployeeGroup,
  EmployeePosition,
  FieldErrors,
  UpdateEmployeeRequest
} from '../../models/employee.model';
import { Grupos } from './grupos/grupos';
import { Cargos } from './cargos/cargos';
import { Vacaciones } from './vacaciones/vacaciones';
import { Horarios } from './horarios/horarios';


type EmployeesSection = 'employees' | 'vacations' | 'schedules' | 'groups' | 'positions';


interface EmployeeForm {
  nombre: string;
  apellido: string;
  direccion: string;
  matricula: string;
  gremio: string;
  telefono: string;
  fecha_nacimiento: string;
  fecha_ingreso: string;
  group_id: number | null;
  position_id: number | null;
}


@Component({
  selector: 'app-empleados',
  imports: [
    FormsModule,
    ButtonDirective,
    DialogModule,
    DatePicker,
    ConfirmDialog,
    InputText,
    TableModule,
    ToastModule,
    Select,
    TabsModule,
    Grupos,
    Cargos,
    Vacaciones,
    Horarios
  ],
  providers: [MessageService, ConfirmationService],
  templateUrl: './empleados.html',
  styleUrl: './empleados.scss'
})
export class Empleados implements OnInit {

  private readonly api = inject(Api);
  private readonly messageService = inject(MessageService);
  private readonly confirmationService = inject(ConfirmationService);

  readonly employees = signal<Employee[]>([]);
  readonly loading = signal(false);
  readonly saving = signal(false);
  readonly search = signal('');
  readonly activeSection = signal<EmployeesSection>('employees');
  readonly loadError = signal(false);
  readonly fieldErrors = signal<FieldErrors>({});
  readonly groups = signal<EmployeeGroup[]>([]);
  readonly positions = signal<EmployeePosition[]>([]);
  readonly groupFilter = signal<number | null>(null);
  readonly positionFilter = signal<number | null>(null);
  readonly unionFilter = signal<string | null>(null);
  readonly statusFilter = signal<'ALL' | 'ACTIVE' | 'INACTIVE'>('ALL');

  readonly dialogVisible = signal(false);
  readonly confirmVisible = signal(false);

  readonly editingId = signal<number | null>(null);
  readonly employeeToDeactivate = signal<Employee | null>(null);

  form: EmployeeForm = this.createEmptyForm();
  deactivationDate = this.today();


  readonly filteredEmployees = computed(() => {
    const term = this.search().trim().toLowerCase();

    return this.employees().filter(employee => {
      const values = [
        employee.nombre,
        employee.apellido,
        employee.direccion,
        employee.matricula,
        employee.gremio,
        employee.group?.nombre,
        employee.telefono
      ];

      const matchesSearch = !term || values.some(value =>
        value?.toLowerCase().includes(term)
      );
      const matchesGroup = this.groupFilter() === null || employee.group?.id === this.groupFilter();
      const matchesPosition = this.positionFilter() === null || employee.position?.id === this.positionFilter();
      const matchesUnion = this.unionFilter() === null || employee.gremio === this.unionFilter();
      const matchesStatus = this.statusFilter() === 'ALL'
        || (this.statusFilter() === 'ACTIVE' ? employee.estado === 'ACTIVO' : employee.estado === 'INACTIVO');
      return matchesSearch && matchesGroup && matchesPosition && matchesUnion && matchesStatus;
    });
  });


  readonly withMatricula = computed(() => {
    return this.employees().filter(employee => !!employee.matricula).length;
  });


  readonly withPhone = computed(() => {
    return this.employees().filter(employee => !!employee.telefono).length;
  });


  readonly withEntryDate = computed(() => {
    return this.employees().filter(employee => !!employee.fecha_ingreso).length;
  });

  readonly activeCount = computed(() => this.employees().filter(employee => employee.estado === 'ACTIVO').length);
  readonly inactiveCount = computed(() => this.employees().filter(employee => employee.estado === 'INACTIVO').length);

  readonly hasActiveFilters = computed(() =>
    !!this.search().trim()
    || this.groupFilter() !== null
    || this.positionFilter() !== null
    || this.unionFilter() !== null
    || this.statusFilter() !== 'ALL'
  );


  readonly groupOptions = computed(() => [
    { label: 'Todos los grupos', value: null },
    ...this.groups().map(group => ({ label: group.nombre, value: group.id }))
  ]);
  readonly assignmentGroupOptions = computed(() => [
    { label: 'Sin grupo', value: null },
    ...this.groups().map(group => ({ label: group.nombre, value: group.id }))
  ]);

  readonly positionOptions = computed(() => [
    { label: 'Todos los cargos', value: null },
    ...this.positions().map(position => ({ label: position.nombre, value: position.id }))
  ]);
  readonly assignmentPositionOptions = computed(() => [
    { label: 'Sin cargo', value: null },
    ...this.positions().map(position => ({ label: position.nombre, value: position.id }))
  ]);

  readonly unionOptions = computed(() => [
    { label: 'Todos los gremios', value: null },
    ...[...new Set(this.employees().map(employee => employee.gremio).filter((value): value is string => !!value))]
      .sort().map(value => ({ label: value, value }))
  ]);

  readonly statusOptions = [
    { label: 'Todos los estados', value: 'ALL' },
    { label: 'Activos', value: 'ACTIVE' },
    { label: 'Dados de baja', value: 'INACTIVE' }
  ];


  ngOnInit(): void {
    void Promise.all([this.loadEmployees(), this.loadGroups(), this.loadPositions()]);
  }


  async loadGroups(): Promise<void> {
    try {
      const response = await firstValueFrom(this.api.getEmployeeGroups());
      this.groups.set(response.groups);
    } catch (error) {
      this.showError(this.getApiError(error));
    }
  }

  async loadPositions(): Promise<void> {
    try { this.positions.set((await firstValueFrom(this.api.getEmployeePositions())).positions); }
    catch (error) { this.showError(this.getApiError(error)); }
  }


  async loadEmployees(): Promise<void> {
    this.loading.set(true);
    this.loadError.set(false);

    try {
      const response = await firstValueFrom(
        this.api.getEmployees()
      );

      this.employees.set(response.employees);

    } catch (error) {
      this.loadError.set(true);
      this.showError(this.getApiError(error));

    } finally {
      this.loading.set(false);
    }
  }


  openCreate(): void {
    this.fieldErrors.set({});
    this.editingId.set(null);
    this.form = this.createEmptyForm();
    this.dialogVisible.set(true);
  }


  openEdit(employee: Employee): void {
    this.fieldErrors.set({});
    this.editingId.set(employee.id);

    this.form = {
      nombre: employee.nombre,
      apellido: employee.apellido,
      direccion: employee.direccion ?? '',
      matricula: employee.matricula ?? '',
      gremio: employee.gremio ?? '',
      telefono: employee.telefono ?? '',
      fecha_nacimiento: employee.fecha_nacimiento,
      fecha_ingreso: employee.fecha_ingreso ?? '',
      group_id: employee.group?.id ?? null,
      position_id: employee.position?.id ?? null
    };

    this.dialogVisible.set(true);
  }


  closeDialog(): void {
    if (this.saving()) {
      return;
    }

    this.dialogVisible.set(false);
  }


  async saveEmployee(): Promise<void> {
    // CU-001-001-001: la validación completa la hace el servidor; acá solo
    // se marcan los obligatorios para no enviar un formulario vacío.
    const missing: FieldErrors = {};

    if (!this.form.nombre.trim()) missing['nombre'] = 'El nombre es obligatorio.';
    if (!this.form.apellido.trim()) missing['apellido'] = 'El apellido es obligatorio.';
    if (!this.form.fecha_nacimiento) missing['fecha_nacimiento'] = 'Este dato es obligatorio.';

    this.fieldErrors.set(missing);

    if (Object.keys(missing).length) {
      this.showError('Completá los campos obligatorios.');
      return;
    }

    this.saving.set(true);

    const payload: CreateEmployeeRequest & UpdateEmployeeRequest = {
      nombre: this.form.nombre.trim(),
      apellido: this.form.apellido.trim(),
      direccion: this.form.direccion.trim() || null,
      matricula: this.form.matricula.trim() || null,
      gremio: this.form.gremio.trim() || null,
      telefono: this.form.telefono.trim() || null,
      fecha_nacimiento: this.form.fecha_nacimiento,
      fecha_ingreso: this.form.fecha_ingreso || null,
      group_id: this.form.group_id,
      position_id: this.form.position_id
    };

    try {
      const employeeId = this.editingId();

      if (employeeId === null) {
        await firstValueFrom(this.api.createEmployee(payload));
      } else {
        await firstValueFrom(this.api.updateEmployee(employeeId, payload));
      }

      this.dialogVisible.set(false);
      await this.loadEmployees();

      this.showSuccess(
        employeeId === null
          ? 'Empleado registrado correctamente.'
          : 'Empleado actualizado correctamente.'
      );

    } catch (error) {
      if (error instanceof HttpErrorResponse && error.error?.errors) {
        this.fieldErrors.set(error.error.errors);
        this.showError(error.error.detail ?? 'Revisá los campos marcados.');
      } else {
        this.showError(this.getApiError(error));
      }

    } finally {
      this.saving.set(false);
    }
  }


  fieldError(field: string): string | null {
    return this.fieldErrors()[field] ?? null;
  }


  clearFieldError(field: string): void {
    if (!this.fieldErrors()[field]) {
      return;
    }

    const { [field]: _removed, ...rest } = this.fieldErrors();
    this.fieldErrors.set(rest);
  }


  // CU-001-003 Baja empleado: diálogo que identifica al empleado.
  askDeactivate(employee: Employee): void {
    this.employeeToDeactivate.set(employee);
    this.deactivationDate = this.today();
    this.confirmVisible.set(true);
  }


  async deactivateEmployee(): Promise<void> {
    const employee = this.employeeToDeactivate();

    if (!employee) {
      return;
    }

    this.saving.set(true);

    try {
      await firstValueFrom(
        this.api.deactivateEmployee(employee.id, { fecha_baja: this.deactivationDate || null })
      );

      this.confirmVisible.set(false);
      this.employeeToDeactivate.set(null);

      await this.loadEmployees();

      this.showSuccess(`${this.getFullName(employee)} quedó dado de baja.`);

    } catch (error) {
      this.showError(this.getApiError(error));

    } finally {
      this.saving.set(false);
    }
  }


  askReactivate(employee: Employee): void {
    this.confirmationService.confirm({
      header: 'Reincorporar empleado',
      message: `¿Confirmás que querés reincorporar a ${this.getFullName(employee)}? Volverá a figurar como activo.`,
      icon: 'pi pi-user-plus',
      acceptLabel: 'Reincorporar',
      rejectLabel: 'Cancelar',
      rejectButtonProps: { severity: 'secondary', outlined: true },
      accept: () => void this.reactivateEmployee(employee)
    });
  }


  toggleEmployeeStatus(employee: Employee): void {
    if (employee.estado === 'ACTIVO') {
      this.askDeactivate(employee);
    } else {
      this.askReactivate(employee);
    }
  }


  resetFilters(): void {
    this.search.set('');
    this.groupFilter.set(null);
    this.positionFilter.set(null);
    this.unionFilter.set(null);
    this.statusFilter.set('ALL');
  }


  private async reactivateEmployee(employee: Employee): Promise<void> {
    this.saving.set(true);

    try {
      await firstValueFrom(this.api.reactivateEmployee(employee.id));
      await this.loadEmployees();
      this.showSuccess(`${this.getFullName(employee)} fue reincorporado.`);

    } catch (error) {
      this.showError(this.getApiError(error));

    } finally {
      this.saving.set(false);
    }
  }


  getFullName(employee: Employee): string {
    return `${employee.apellido}, ${employee.nombre}`;
  }


  formatDate(date: string | null): string {
    if (!date) {
      return '-';
    }

    const [year, month, day] = date.split('-');

    return `${day}/${month}/${year}`;
  }


  private showSuccess(message: string): void {
    this.messageService.add({
      severity: 'success',
      summary: 'Correcto',
      detail: message,
      life: 3000
    });
  }


  private showError(message: string): void {
    this.messageService.add({
      severity: 'error',
      summary: 'Error',
      detail: message,
      life: 4000
    });
  }


  private today(): string {
    const today = new Date();
    return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  }


  private createEmptyForm(): EmployeeForm {
    return {
      nombre: '',
      apellido: '',
      direccion: '',
      matricula: '',
      gremio: '',
      telefono: '',
      fecha_nacimiento: '',
      fecha_ingreso: '',
      group_id: null,
      position_id: null
    };
  }


  private getApiError(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      if (error.status === 403) {
        return (
          error.error?.detail ??
          'No tenés permisos para administrar empleados.'
        );
      }

      if (error.status === 0) {
        return 'No se pudo conectar con el servidor. Intentá nuevamente.';
      }

      if (error.error?.errors) {
        const values = Object.values(error.error.errors);

        if (values.length) {
          return String(values[0]);
        }
      }

      if (error.error?.detail) {
        return error.error.detail;
      }
    }

    return 'Ocurrió un error inesperado.';
  }
}
