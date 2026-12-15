import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

import { ButtonDirective } from 'primeng/button';
import { DatePicker } from 'primeng/datepicker';
import { DialogModule } from 'primeng/dialog';
import { MessageService } from 'primeng/api';
import { Select } from 'primeng/select';
import { ToastModule } from 'primeng/toast';

import { HistoryChart, HistoryPoint } from '../../components/history-chart/history-chart';
import {
  DashboardBreakdown,
  DashboardFilters,
  DashboardMovement,
  DashboardMovements,
  DashboardOptions,
  DashboardResponse,
  DashboardRubro,
  DashboardRubroKey,
  Variation,
} from '../../models/dashboard.model';
import { Api } from '../../services/api';

const RUBRO_ICONS: Record<DashboardRubroKey, string> = {
  sueldos: 'pi pi-wallet',
  reintegros: 'pi pi-percentage',
  prestamos: 'pi pi-money-bill',
  gastos: 'pi pi-credit-card',
};

/**
 * CU-003 Consultar dashboard histórico.
 *
 * El backend arma el árbol Composite (período → rubro → componente → registros)
 * y responde los totales, los KPI y los desgloses. Esta pantalla solo los
 * presenta y conserva los filtros activos para el detalle y la exportación.
 */
@Component({
  selector: 'app-dashboard',
  imports: [FormsModule, ButtonDirective, DatePicker, DialogModule, Select, ToastModule, HistoryChart],
  providers: [MessageService],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss', './dashboard-dialogs.scss'],
})
export class Dashboard implements OnInit {
  private readonly api = inject(Api);
  private readonly messageService = inject(MessageService);

  readonly data = signal<DashboardResponse | null>(null);
  readonly options = signal<DashboardOptions>({ empleados: [], grupos: [], cargos: [] });
  readonly loading = signal(false);
  readonly loadError = signal<string | null>(null);

  // --- Filtros (CU-003-006) ---
  readonly employeeFilter = signal<number | null>(null);
  readonly groupFilter = signal<number | null>(null);
  readonly positionFilter = signal<number | null>(null);
  readonly fromDate = signal<Date | null>(null);
  readonly toDate = signal<Date | null>(null);

  readonly filters = computed<DashboardFilters>(() => ({
    empleado: this.employeeFilter(),
    grupo: this.groupFilter(),
    cargo: this.positionFilter(),
    desde: this.toPeriod(this.fromDate()),
    hasta: this.toPeriod(this.toDate()),
  }));

  readonly hasFilters = computed(() => Object.values(this.filters()).some((value) => value !== null));

  readonly activeFilters = computed(() => {
    const labels = [...(this.data()?.filtros_descripcion ?? [])];
    const { desde, hasta } = this.filters();

    if (desde || hasta) {
      labels.push(`Períodos: ${desde ? this.formatPeriod(desde) : 'inicio'} a ${hasta ? this.formatPeriod(hasta) : 'hoy'}`);
    }

    return labels;
  });

  readonly employeeOptions = computed(() =>
    this.options().empleados.map((item) => ({
      label: item.activo === false ? `${item.nombre} (baja)` : item.nombre,
      value: item.id,
    })),
  );
  readonly groupOptions = computed(() => this.options().grupos.map((item) => ({ label: item.nombre, value: item.id })));
  readonly positionOptions = computed(() => this.options().cargos.map((item) => ({ label: item.nombre, value: item.id })));

  // --- Vista ---
  readonly selectedCurrency = signal<Partial<Record<DashboardRubroKey, string>>>({});
  readonly tableView = signal<Partial<Record<DashboardRubroKey, boolean>>>({});

  readonly rubros = computed(() => this.data()?.rubros ?? []);
  readonly hasAnyData = computed(() => this.rubros().some((rubro) => rubro.con_datos));
  readonly periodRange = computed(() => {
    const periodos = this.data()?.periodos ?? [];
    return periodos.length ? `${this.formatPeriod(periodos[0])} a ${this.formatPeriod(periodos[periodos.length - 1])}` : '';
  });

  // --- Desglose (CU-003-005-001) ---
  readonly breakdownVisible = signal(false);
  readonly breakdownLoading = signal(false);
  readonly breakdown = signal<DashboardBreakdown | null>(null);
  readonly breakdownError = signal<string | null>(null);
  private breakdownRequest: { rubro: DashboardRubro; currency: string } | null = null;
  readonly breakdownCurrency = signal('ARS');

  // --- Movimientos (CU-003-007) y comprobantes (CU-003-007-001) ---
  readonly movementsVisible = signal(false);
  readonly movementsLoading = signal(false);
  readonly movements = signal<DashboardMovements | null>(null);
  readonly movementsError = signal<string | null>(null);
  readonly receiptsFor = signal<DashboardMovement | null>(null);
  private movementsRequest: { rubro: DashboardRubroKey; periodo: string } | null = null;

  // --- Exportación (CU-003-008) ---
  readonly exportVisible = signal(false);
  readonly exportFormat = signal<'pdf' | 'xlsx'>('pdf');
  readonly exporting = signal(false);

  ngOnInit(): void {
    void this.loadOptions();
    void this.load();
  }

  async load(): Promise<void> {
    this.loading.set(true);
    this.loadError.set(null);

    try {
      this.data.set(await firstValueFrom(this.api.getDashboard(this.filters())));
    } catch (error) {
      this.loadError.set(this.getApiError(error, 'No se pudo cargar el dashboard.'));
    } finally {
      this.loading.set(false);
    }
  }

  private async loadOptions(): Promise<void> {
    try {
      this.options.set(await firstValueFrom(this.api.getDashboardOptions()));
    } catch {
      // Sin opciones el dashboard sigue funcionando sin filtros.
    }
  }

  setFilter(filter: 'empleado' | 'grupo' | 'cargo', value: number | null): void {
    const target = { empleado: this.employeeFilter, grupo: this.groupFilter, cargo: this.positionFilter }[filter];
    target.set(value ?? null);
    void this.load();
  }

  setRange(edge: 'from' | 'to', value: Date | null): void {
    (edge === 'from' ? this.fromDate : this.toDate).set(value ?? null);
    void this.load();
  }

  clearFilters(): void {
    this.employeeFilter.set(null);
    this.groupFilter.set(null);
    this.positionFilter.set(null);
    this.fromDate.set(null);
    this.toDate.set(null);
    void this.load();
  }

  // ====================== RUBROS ======================

  icon(rubro: DashboardRubro): string {
    return RUBRO_ICONS[rubro.clave];
  }

  currency(rubro: DashboardRubro): string {
    return this.selectedCurrency()[rubro.clave] ?? rubro.monedas[0] ?? 'ARS';
  }

  setCurrency(rubro: DashboardRubro, currency: string): void {
    this.selectedCurrency.update((current) => ({ ...current, [rubro.clave]: currency }));
  }

  toggleTable(rubro: DashboardRubro): void {
    this.tableView.update((current) => ({ ...current, [rubro.clave]: !current[rubro.clave] }));
  }

  points(rubro: DashboardRubro): HistoryPoint[] {
    const currency = this.currency(rubro);
    return rubro.serie.map((point) => ({ periodo: point.periodo, valor: Number(point.importes[currency] ?? 0) }));
  }

  variation(rubro: DashboardRubro): Variation | null {
    return rubro.kpi?.variaciones?.[this.currency(rubro)] ?? null;
  }

  lastAmount(rubro: DashboardRubro): string {
    const currency = this.currency(rubro);
    const last = rubro.kpi ? rubro.serie.find((point) => point.periodo === rubro.kpi!.periodo) : null;
    return this.formatAmount(last?.importes[currency] ?? 0, currency);
  }

  trend(variation: Variation | null): 'up' | 'down' | 'flat' {
    const difference = Number(variation?.diferencia ?? 0);
    return difference > 0 ? 'up' : difference < 0 ? 'down' : 'flat';
  }

  // ====================== DESGLOSE ======================

  openBreakdown(rubro: DashboardRubro): void {
    if (!rubro.kpi?.variaciones || !rubro.kpi.anterior) {
      return;
    }

    this.breakdownRequest = { rubro, currency: this.currency(rubro) };
    this.breakdownVisible.set(true);
    void this.loadBreakdown();
  }

  async loadBreakdown(): Promise<void> {
    const request = this.breakdownRequest;

    if (!request?.rubro.kpi?.anterior) {
      return;
    }

    this.breakdownLoading.set(true);
    this.breakdownError.set(null);
    this.breakdown.set(null);
    this.breakdownCurrency.set(request.currency);

    try {
      this.breakdown.set(
        await firstValueFrom(
          this.api.getDashboardBreakdown(this.filters(), request.rubro.clave, request.rubro.kpi.periodo, request.rubro.kpi.anterior),
        ),
      );
    } catch (error) {
      this.breakdownError.set(this.getApiError(error, 'No se pudo cargar el desglose.'));
    } finally {
      this.breakdownLoading.set(false);
    }
  }

  breakdownRows = computed(() => {
    const data = this.breakdown();
    const currency = this.breakdownCurrency();
    return (data?.componentes ?? [])
      .map((item) => ({ descripcion: item.descripcion, variation: item.variaciones[currency] }))
      .filter((row) => !!row.variation);
  });

  maxBreakdownDifference = computed(() =>
    Math.max(1, ...this.breakdownRows().map((row) => Math.abs(Number(row.variation.diferencia)))),
  );

  contributionWidth(variation: Variation): number {
    return (Math.abs(Number(variation.diferencia)) / this.maxBreakdownDifference()) * 100;
  }

  // ====================== MOVIMIENTOS ======================

  openMovements(rubro: DashboardRubroKey, periodo: string): void {
    this.movementsRequest = { rubro, periodo };
    this.receiptsFor.set(null);
    this.movementsVisible.set(true);
    void this.loadMovements();
  }

  async loadMovements(): Promise<void> {
    const request = this.movementsRequest;

    if (!request) {
      return;
    }

    this.movementsLoading.set(true);
    this.movementsError.set(null);
    this.movements.set(null);

    try {
      this.movements.set(await firstValueFrom(this.api.getDashboardMovements(this.filters(), request.rubro, request.periodo)));
    } catch (error) {
      this.movementsError.set(this.getApiError(error, 'No se pudo cargar el detalle.'));
    } finally {
      this.movementsLoading.set(false);
    }
  }

  totalEntries(amounts: Record<string, string> | undefined): { currency: string; amount: string }[] {
    return Object.entries(amounts ?? {}).map(([currency, amount]) => ({ currency, amount }));
  }

  receiptUrl(movement: DashboardMovement, receiptId: number): string {
    return this.api.dashboardReceiptUrl(movement.rubro, receiptId);
  }

  receiptIcon(contentType: string): string {
    if (contentType === 'application/pdf') return 'pi pi-file-pdf';
    if (contentType.startsWith('image/')) return 'pi pi-image';
    return 'pi pi-file';
  }

  // ====================== EXPORTAR ======================

  openExport(): void {
    this.exportFormat.set('pdf');
    this.exportVisible.set(true);
  }

  async exportReport(): Promise<void> {
    const format = this.exportFormat();
    this.exporting.set(true);

    try {
      const blob = await firstValueFrom(this.api.exportDashboard(this.filters(), format));
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `dashboard-historico.${format}`;
      link.click();
      URL.revokeObjectURL(url);
      this.exportVisible.set(false);
      this.messageService.add({ severity: 'success', summary: 'Correcto', detail: `Informe ${format.toUpperCase()} generado.`, life: 3000 });
    } catch (error) {
      this.messageService.add({ severity: 'error', summary: 'Error', detail: await this.getBlobError(error), life: 4500 });
    } finally {
      this.exporting.set(false);
    }
  }

  // ====================== FORMATO ======================

  formatAmount(value: string | number | null | undefined, currency = 'ARS'): string {
    return new Intl.NumberFormat('es-AR', { style: 'currency', currency, maximumFractionDigits: 2 }).format(
      Number(value ?? 0),
    );
  }

  formatDifference(value: string, currency: string): string {
    const number = Number(value);
    return `${number > 0 ? '+' : ''}${this.formatAmount(number, currency)}`;
  }

  formatPercent(value: string | null): string {
    if (value === null) {
      return '% no calculable';
    }

    const number = Number(value);
    return `${number > 0 ? '+' : ''}${number.toLocaleString('es-AR', { maximumFractionDigits: 2 })} %`;
  }

  formatPeriod(periodo: string | null | undefined): string {
    if (!periodo) {
      return '';
    }

    const [year, month] = periodo.split('-');
    return `${month}/${year}`;
  }

  formatDate(value: string): string {
    const [year, month, day] = value.split('-');
    return day ? `${day}/${month}/${year}` : `${month}/${year}`;
  }

  private toPeriod(value: Date | null): string | null {
    return value ? `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, '0')}` : null;
  }

  private getApiError(error: unknown, fallback: string): string {
    return error instanceof HttpErrorResponse && error.error?.detail ? error.error.detail : fallback;
  }

  private async getBlobError(error: unknown): Promise<string> {
    if (error instanceof HttpErrorResponse && error.error instanceof Blob) {
      try {
        return JSON.parse(await error.error.text()).detail ?? 'No se pudo generar el informe.';
      } catch {
        return 'No se pudo generar el informe.';
      }
    }

    return this.getApiError(error, 'No se pudo generar el informe.');
  }
}
