import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { firstValueFrom } from 'rxjs';
import { MessageService } from 'primeng/api';
import { ButtonDirective } from 'primeng/button';
import { DatePicker } from 'primeng/datepicker';
import { Dialog } from 'primeng/dialog';
import { InputText } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { Toast } from 'primeng/toast';
import { EmployeeGroup } from '../../models/employee.model';
import { HomeCashDashboard } from '../../models/home-dashboard.model';
import { Api } from '../../services/api';
import { formatMoneyInput, normalizeMoneyInput } from '../../utils/money-input';

@Component({
  selector: 'app-home',
  imports: [FormsModule, ButtonDirective, DatePicker, Dialog, InputText, Select, Toast],
  providers: [MessageService],
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home implements OnInit {
  private readonly api = inject(Api);
  private readonly messages = inject(MessageService);
  readonly periodDate = signal(new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  readonly dashboard = signal<HomeCashDashboard | null>(null);
  readonly groups = signal<EmployeeGroup[]>([]);
  readonly loading = signal(false);
  readonly saving = signal(false);
  readonly starlinkVisible = signal(false);
  starlinkAmount = '';
  starlinkGroupId: number | null = null;
  readonly groupOptions = computed(() => [
    { label: 'Sin grupo', value: null },
    ...this.groups().map((group) => ({ label: group.nombre, value: group.id })),
  ]);
  ngOnInit(): void {
    void Promise.all([this.load(), this.loadGroups()]);
  }
  async load(): Promise<void> {
    this.loading.set(true);
    try {
      this.dashboard.set(await firstValueFrom(this.api.getHomeCashDashboard(this.period())));
    } catch (error) {
      this.showError(error);
    } finally {
      this.loading.set(false);
    }
  }
  async loadGroups(): Promise<void> {
    try {
      const response = await firstValueFrom(this.api.getEmployeeGroups());
      this.groups.set(response.groups);
    } catch (error) {
      this.showError(error);
    }
  }
  changePeriod(value: Date): void {
    if (!value) return;
    this.periodDate.set(new Date(value.getFullYear(), value.getMonth(), 1));
    void this.load();
  }
  movePeriod(offset: number): void {
    const value = this.periodDate();
    this.changePeriod(new Date(value.getFullYear(), value.getMonth() + offset, 1));
  }
  openStarlink(): void {
    const data = this.dashboard();
    this.starlinkAmount = data?.starlink ?? '';
    this.starlinkGroupId = data?.starlink_group_id ?? null;
    this.starlinkVisible.set(true);
  }
  updateStarlinkAmount(value: string): void {
    const normalized = normalizeMoneyInput(value);
    if (normalized !== null) this.starlinkAmount = normalized;
  }
  formatMoneyInput(value: string): string {
    return formatMoneyInput(value);
  }
  async saveStarlink(): Promise<void> {
    const amount = Number(this.starlinkAmount || 0);
    if (!Number.isFinite(amount) || amount < 0) {
      this.messages.add({
        severity: 'error',
        summary: 'Error',
        detail: 'Ingresá un importe válido.',
      });
      return;
    }
    this.saving.set(true);
    try {
      await firstValueFrom(
        this.api.updateHomeStarlink(this.period(), amount, this.starlinkGroupId),
      );
      this.starlinkVisible.set(false);
      await this.load();
      this.messages.add({
        severity: 'success',
        summary: 'Correcto',
        detail: 'Starlink actualizado para el período.',
      });
    } catch (error) {
      this.showError(error);
    } finally {
      this.saving.set(false);
    }
  }
  formatCurrency(value: string | number | null | undefined): string {
    return new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS' }).format(
      Number(value ?? 0),
    );
  }
  percent(value: string | number, total: string | number): number {
    const denominator = Number(total);
    return denominator > 0 ? Math.min(100, Math.max(0, (Number(value) / denominator) * 100)) : 0;
  }
  groupMax(data: HomeCashDashboard): number {
    return Math.max(0, ...data.groups.map((group) => Number(group.total)));
  }
  periodLabel(): string {
    const label = new Intl.DateTimeFormat('es-AR', { month: 'long', year: 'numeric' }).format(
      this.periodDate(),
    );
    return label[0].toUpperCase() + label.slice(1);
  }
  private period(): string {
    const value = this.periodDate();
    return `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, '0')}`;
  }
  private showError(error: unknown): void {
    this.messages.add({
      severity: 'error',
      summary: 'Error',
      detail:
        error instanceof HttpErrorResponse && error.error?.detail
          ? error.error.detail
          : 'No se pudo cargar la información.',
    });
  }
}
