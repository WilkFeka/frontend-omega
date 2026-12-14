import {
  Component,
  computed,
  inject,
  OnInit,
  signal
} from '@angular/core';

import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

import { ButtonDirective } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputText } from 'primeng/inputtext';
import { TableModule } from 'primeng/table';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { MultiSelect } from 'primeng/multiselect';
import { Select } from 'primeng/select';
import { TabsModule } from 'primeng/tabs';

import { Api } from '../../services/api';
import { Auth, SectionKey } from '../../services/auth';
import { Employee } from '../../models/employee.model';
import { SectionPicker } from '../../components/section-picker/section-picker';
import { GruposPermisos } from './grupos-permisos/grupos-permisos';

import {
  CreateUserRequest,
  PermissionGroup,
  SectionInfo,
  UpdateUserRequest,
  User
} from '../../models/user.model';



interface UserForm {
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  password: string;
  is_staff: boolean;
  user_active: boolean;
  membership_active: boolean;
  employee_id: number | null;
  secciones: SectionKey[];
  grupos: number[];
}


@Component({
  selector: 'app-usuarios',
  imports: [
    FormsModule,
    ButtonDirective,
    DialogModule,
    InputText,
    TableModule,
    ToastModule,
    MultiSelect,
    Select,
    TabsModule,
    SectionPicker,
    GruposPermisos
  ],
  providers: [
    MessageService
  ],
  templateUrl: './usuarios.html',
  styleUrls: ['./usuarios.scss', './usuarios-permisos.scss']
})
export class Usuarios implements OnInit {

  private readonly api = inject(Api);
  private readonly messageService = inject(MessageService);
  private readonly auth = inject(Auth);

  readonly activeTab = signal<'users' | 'groups'>('users');
  readonly sections = signal<SectionInfo[]>([]);
  readonly permissionGroups = signal<PermissionGroup[]>([]);
  readonly employees = signal<Employee[]>([]);
  readonly isAdmin = computed(() => this.auth.permissions()?.administrador ?? false);
  readonly fieldErrors = signal<Record<string, string>>({});

  readonly users = signal<User[]>([]);
  readonly tenantName = signal('');
  readonly loading = signal(false);
  readonly saving = signal(false);
  readonly search = signal('');

  readonly dialogVisible = signal(false);
  readonly confirmVisible = signal(false);

  readonly editingId = signal<number | null>(null);
  readonly userToDeactivate = signal<User | null>(null);

  form: UserForm = this.createEmptyForm();


  readonly filteredUsers = computed(() => {
    const term = this.search().trim().toLowerCase();

    if (!term) {
      return this.users();
    }

    return this.users().filter(user => {
      const values = [
        user.username,
        user.email,
        user.first_name,
        user.last_name
      ];

      return values.some(value =>
        value?.toLowerCase().includes(term)
      );
    });
  });

  resetFilters(): void {
    this.search.set('');
  }


  readonly activeUsers = computed(() => {
    return this.users().filter(user =>
      user.user_active &&
      user.membership_active
    ).length;
  });


  readonly inactiveUsers = computed(() => {
    return this.users().filter(user =>
      !user.user_active ||
      !user.membership_active
    ).length;
  });


  readonly admins = computed(() => {
    return this.users().filter(user =>
      user.is_staff ||
      user.is_superuser
    ).length;
  });


  // Empleados que se pueden vincular: los activos que no tienen otro usuario.
  readonly employeeOptions = computed(() => {
    const editing = this.editingId();
    const taken = new Set(
      this.users()
        .filter(user => user.id !== editing && user.employee)
        .map(user => user.employee!.id)
    );

    return this.employees()
      .filter(employee => !taken.has(employee.id))
      .filter(employee => employee.estado === 'ACTIVO' || employee.id === this.form.employee_id)
      .map(employee => ({
        label: `${employee.apellido}, ${employee.nombre}${employee.estado === 'ACTIVO' ? '' : ' (inactivo)'}`,
        value: employee.id
      }));
  });

  readonly groupOptions = computed(() =>
    this.permissionGroups().map(group => ({ label: group.nombre, value: group.id }))
  );


  ngOnInit(): void {
    void this.loadUsers();
    void this.loadPermissionData();
  }


  async loadPermissionData(): Promise<void> {
    try {
      const [sections, groups, employees] = await Promise.all([
        firstValueFrom(this.api.getSections()),
        firstValueFrom(this.api.getPermissionGroups()),
        firstValueFrom(this.api.getEmployees())
      ]);

      this.sections.set(sections.secciones);
      this.permissionGroups.set(groups.groups);
      this.employees.set(employees.employees);

    } catch (error) {
      this.showError(this.getApiError(error));
    }
  }


  // Cuando cambian los grupos en su pestaña, se refrescan opciones y usuarios.
  onGroupsChanged(groups: PermissionGroup[]): void {
    this.permissionGroups.set(groups);
    void this.loadUsers();
  }


  // Secciones que el usuario ya obtiene por los grupos elegidos en el formulario.
  inheritedSections(): SectionKey[] {
    const selected = new Set(this.form.grupos);

    return [...new Set(
      this.permissionGroups()
        .filter(group => selected.has(group.id))
        .flatMap(group => group.secciones)
    )];
  }


  // Al vincular un empleado se sugiere el portal y se completan nombre y apellido.
  onEmployeeChange(employeeId: number | null): void {
    this.form.employee_id = employeeId;
    this.clearFieldError('employee_id');

    if (employeeId === null) {
      return;
    }

    const employee = this.employees().find(item => item.id === employeeId);

    if (employee) {
      this.form.first_name ||= employee.nombre;
      this.form.last_name ||= employee.apellido;
    }

    if (!this.form.secciones.includes('portal') && !this.inheritedSections().includes('portal')) {
      this.form.secciones = [...this.form.secciones, 'portal'];
    }
  }


  clearFieldError(field: string): void {
    if (this.fieldErrors()[field]) {
      const { [field]: _removed, ...rest } = this.fieldErrors();
      this.fieldErrors.set(rest);
    }
  }


  sectionName(key: SectionKey): string {
    return this.sections().find(section => section.clave === key)?.nombre ?? key;
  }


  employeeName(user: User): string {
    return user.employee ? `${user.employee.apellido}, ${user.employee.nombre}` : '';
  }


  async loadUsers(): Promise<void> {
    this.loading.set(true);

    try {
      const response = await firstValueFrom(
        this.api.getUsers()
      );

      this.users.set(response.users);
      this.tenantName.set(response.tenant.name);

    } catch (error) {
      this.showError(
        this.getApiError(error)
      );

    } finally {
      this.loading.set(false);
    }
  }


  openCreate(): void {
    this.editingId.set(null);
    this.form = this.createEmptyForm();
    this.fieldErrors.set({});
    this.dialogVisible.set(true);
  }


  openEdit(user: User): void {
    this.editingId.set(user.id);

    this.form = {
      username: user.username,
      email: user.email,
      first_name: user.first_name,
      last_name: user.last_name,
      password: '',
      is_staff: user.is_staff,
      user_active: user.user_active,
      membership_active: user.membership_active,
      employee_id: user.employee?.id ?? null,
      secciones: [...user.secciones],
      grupos: user.grupos.map(group => group.id)
    };

    this.fieldErrors.set({});
    this.dialogVisible.set(true);
  }


  closeDialog(): void {
    if (this.saving()) {
      return;
    }

    this.dialogVisible.set(false);
  }


  async saveUser(): Promise<void> {
    if (!this.form.username.trim()) {
      this.showError(
        'El username es obligatorio.'
      );

      return;
    }

    if (
      this.editingId() === null &&
      this.form.password.length < 6
    ) {
      this.showError(
        'La contraseña debe tener al menos 6 caracteres.'
      );

      return;
    }

    this.saving.set(true);

    try {
      const userId = this.editingId();

      if (userId === null) {
        const payload: CreateUserRequest = {
          username: this.form.username.trim(),
          email: this.form.email.trim(),
          password: this.form.password,
          first_name: this.form.first_name.trim(),
          last_name: this.form.last_name.trim(),
          is_staff: this.form.is_staff,
          employee_id: this.form.employee_id,
          secciones: this.form.secciones,
          grupos: this.form.grupos
        };

        await firstValueFrom(
          this.api.createUser(payload)
        );

        this.dialogVisible.set(false);

        await this.loadUsers();

        this.showSuccess(
          'Usuario creado correctamente.'
        );

      } else {
        const payload: UpdateUserRequest = {
          username: this.form.username.trim(),
          email: this.form.email.trim(),
          first_name: this.form.first_name.trim(),
          last_name: this.form.last_name.trim(),
          is_staff: this.form.is_staff,
          user_active: this.form.user_active,
          membership_active: this.form.membership_active,
          employee_id: this.form.employee_id,
          secciones: this.form.secciones,
          grupos: this.form.grupos
        };

        if (this.form.password) {
          payload.password = this.form.password;
        }

        await firstValueFrom(
          this.api.updateUser(
            userId,
            payload
          )
        );

        this.dialogVisible.set(false);

        await this.loadUsers();

        this.showSuccess(
          'Usuario actualizado correctamente.'
        );
      }

    } catch (error) {
      if (error instanceof HttpErrorResponse && error.error?.errors) {
        this.fieldErrors.set(error.error.errors);
      }

      this.showError(
        this.getApiError(error)
      );

    } finally {
      this.saving.set(false);
    }
  }


  askDeactivate(user: User): void {
    this.userToDeactivate.set(user);
    this.confirmVisible.set(true);
  }


  async deactivate(): Promise<void> {
    const user = this.userToDeactivate();

    if (!user) {
      return;
    }

    this.saving.set(true);

    try {
      await firstValueFrom(
        this.api.deactivateUser(user.id)
      );

      this.confirmVisible.set(false);
      this.userToDeactivate.set(null);

      await this.loadUsers();

      this.showSuccess(
        'Acceso desactivado correctamente.'
      );

    } catch (error) {
      this.showError(
        this.getApiError(error)
      );

    } finally {
      this.saving.set(false);
    }
  }


  async reactivate(user: User): Promise<void> {
    try {
      await firstValueFrom(
        this.api.updateUser(
          user.id,
          {
            membership_active: true
          }
        )
      );

      await this.loadUsers();

      this.showSuccess(
        'Acceso reactivado correctamente.'
      );

    } catch (error) {
      this.showError(
        this.getApiError(error)
      );
    }
  }


  getDisplayName(user: User): string {
    const fullName = [
      user.first_name,
      user.last_name
    ]
      .filter(Boolean)
      .join(' ');

    return fullName || '-';
  }


  getRole(user: User): string {
    if (user.is_superuser) {
      return 'Superusuario';
    }

    if (user.is_staff) {
      return 'Administrador';
    }

    return 'Usuario';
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


  private createEmptyForm(): UserForm {
    return {
      username: '',
      email: '',
      first_name: '',
      last_name: '',
      password: '',
      is_staff: false,
      user_active: true,
      membership_active: true,
      employee_id: null,
      secciones: [],
      grupos: []
    };
  }


  private getApiError(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      if (error.status === 403) {
        return (
          error.error?.detail ??
          'No tenés permisos para administrar usuarios.'
        );
      }

      if (error.status === 409) {
        return (
          error.error?.detail ??
          'El usuario ya existe.'
        );
      }

      if (error.error?.errors) {
        const values = Object.values(
          error.error.errors
        );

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
