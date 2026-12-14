import { Component, computed, inject, input, OnInit, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

import { ButtonDirective } from 'primeng/button';
import { Dialog } from 'primeng/dialog';
import { InputText } from 'primeng/inputtext';
import { MessageService } from 'primeng/api';
import { TableModule } from 'primeng/table';
import { Toast } from 'primeng/toast';

import { Api } from '../../../services/api';
import { SectionKey } from '../../../services/auth';
import { FieldErrors } from '../../../models/employee.model';
import { PermissionGroup, SectionInfo } from '../../../models/user.model';
import { SectionPicker } from '../../../components/section-picker/section-picker';


interface GroupForm {
  nombre: string;
  descripcion: string;
  secciones: SectionKey[];
}


@Component({
  selector: 'app-grupos-permisos',
  imports: [FormsModule, ButtonDirective, Dialog, InputText, TableModule, Toast, SectionPicker],
  providers: [MessageService],
  templateUrl: './grupos-permisos.html',
  styleUrl: './grupos-permisos.scss'
})
export class GruposPermisos implements OnInit {

  readonly sections = input<SectionInfo[]>([]);
  readonly groupsChanged = output<PermissionGroup[]>();

  private readonly api = inject(Api);
  private readonly messageService = inject(MessageService);

  readonly groups = signal<PermissionGroup[]>([]);
  readonly search = signal('');
  readonly loading = signal(false);
  readonly loadError = signal(false);
  readonly saving = signal(false);
  readonly dialogVisible = signal(false);
  readonly confirmVisible = signal(false);
  readonly editingId = signal<number | null>(null);
  readonly groupToDelete = signal<PermissionGroup | null>(null);
  readonly errors = signal<FieldErrors>({});

  form: GroupForm = this.emptyForm();

  readonly filteredGroups = computed(() => {
    const term = this.search().trim().toLowerCase();
    return this.groups().filter(group =>
      !term || group.nombre.toLowerCase().includes(term) || group.descripcion.toLowerCase().includes(term));
  });


  ngOnInit(): void {
    void this.load();
  }


  async load(): Promise<void> {
    this.loading.set(true);
    this.loadError.set(false);

    try {
      const response = await firstValueFrom(this.api.getPermissionGroups());
      this.groups.set(response.groups);
      this.groupsChanged.emit(response.groups);
    } catch (error) {
      this.loadError.set(true);
      this.showError(this.getApiError(error));
    } finally {
      this.loading.set(false);
    }
  }


  sectionName(key: SectionKey): string {
    return this.sections().find(section => section.clave === key)?.nombre ?? key;
  }


  openCreate(): void {
    this.editingId.set(null);
    this.form = this.emptyForm();
    this.errors.set({});
    this.dialogVisible.set(true);
  }


  openEdit(group: PermissionGroup): void {
    this.editingId.set(group.id);
    this.form = { nombre: group.nombre, descripcion: group.descripcion, secciones: [...group.secciones] };
    this.errors.set({});
    this.dialogVisible.set(true);
  }


  async save(): Promise<void> {
    const errors: FieldErrors = {};

    if (!this.form.nombre.trim()) {
      errors['nombre'] = 'El nombre es obligatorio.';
    }

    if (!this.form.secciones.length) {
      errors['secciones'] = 'Seleccioná al menos una sección.';
    }

    this.errors.set(errors);

    if (Object.keys(errors).length) {
      return;
    }

    this.saving.set(true);

    try {
      const payload = { ...this.form, nombre: this.form.nombre.trim(), descripcion: this.form.descripcion.trim() };
      const groupId = this.editingId();

      if (groupId === null) {
        await firstValueFrom(this.api.createPermissionGroup(payload));
      } else {
        await firstValueFrom(this.api.updatePermissionGroup(groupId, payload));
      }

      this.dialogVisible.set(false);
      await this.load();
      this.showSuccess(groupId === null ? 'Grupo de permisos creado.' : 'Grupo de permisos actualizado.');

    } catch (error) {
      if (error instanceof HttpErrorResponse && error.error?.errors) {
        this.errors.set(error.error.errors);
      }
      this.showError(this.getApiError(error));

    } finally {
      this.saving.set(false);
    }
  }


  askDelete(group: PermissionGroup): void {
    this.groupToDelete.set(group);
    this.confirmVisible.set(true);
  }


  async delete(): Promise<void> {
    const group = this.groupToDelete();

    if (!group) {
      return;
    }

    this.saving.set(true);

    try {
      await firstValueFrom(this.api.deletePermissionGroup(group.id));
      this.confirmVisible.set(false);
      await this.load();
      this.showSuccess(`Grupo ${group.nombre} eliminado.`);
    } catch (error) {
      this.showError(this.getApiError(error));
    } finally {
      this.saving.set(false);
    }
  }


  private emptyForm(): GroupForm {
    return { nombre: '', descripcion: '', secciones: [] };
  }

  private showSuccess(detail: string): void {
    this.messageService.add({ severity: 'success', summary: 'Correcto', detail, life: 3000 });
  }

  private showError(detail: string): void {
    this.messageService.add({ severity: 'error', summary: 'Error', detail, life: 4000 });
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
