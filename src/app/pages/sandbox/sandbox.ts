import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { KeyValuePipe } from '@angular/common';
import { firstValueFrom } from 'rxjs';

import { ButtonDirective } from 'primeng/button';
import { DatePicker } from 'primeng/datepicker';
import { DialogModule } from 'primeng/dialog';
import { InputText } from 'primeng/inputtext';
import { MessageService } from 'primeng/api';
import { Select } from 'primeng/select';
import { Textarea } from 'primeng/textarea';
import { ToastModule } from 'primeng/toast';

import {
  SandboxAdjustment,
  SandboxAdjustmentType,
  SandboxBase,
  SandboxComparison,
  SandboxConfiguration,
  SandboxCriterion,
  SandboxCurrency,
  SandboxLayoff,
  SandboxDirection,
  SandboxElement,
  SandboxExplanation,
  SandboxProposal,
  SandboxResults,
  SandboxScenarioSummary,
  SandboxScope,
  SandboxValidationError,
  SandboxVariation,
} from '../../models/sandbox.model';
import { Api } from '../../services/api';

type ApplyTo = 'seleccion' | 'sueldos' | 'gastos' | 'todo' | SandboxCriterion;

const CRITERION_TYPE: Record<SandboxCriterion, 'sueldo' | 'gasto'> = { grupo: 'sueldo', puesto: 'sueldo', categoria: 'gasto' };
const CRITERION_LABEL: Record<SandboxCriterion, string> = { grupo: 'Grupo', puesto: 'Puesto', categoria: 'Categoría de gasto' };

const EMPTY_CONFIG: SandboxConfiguration = { ajustes: [], hipoteticos: [], bajas: [], supuestos: '', horizonte: 1, inflacion_gastos: '' };
const MAX_HORIZON = 12;

/**
 * CU-004 Omega Sandbox.
 *
 * La pantalla arma la configuración del escenario; el backend valida, calcula y
 * compara sobre una copia firmada de la base. Las funciones de IA (proponer y
 * explicar) son opcionales: si Ollama no responde, todo lo manual sigue igual.
 */
@Component({
  selector: 'app-sandbox',
  imports: [FormsModule, KeyValuePipe, ButtonDirective, DatePicker, DialogModule, InputText, Select, Textarea, ToastModule],
  providers: [MessageService],
  templateUrl: './sandbox.html',
  styleUrls: ['./sandbox.scss', './sandbox-config.scss', './sandbox-results.scss'],
})
export class Sandbox implements OnInit {
  private readonly api = inject(Api);
  private readonly messages = inject(MessageService);

  readonly aiAvailable = signal<boolean | null>(null);
  readonly indicatorKeys = ['sueldos', 'gastos', 'total'] as const;

  // ====================== CU-004-001 BASE ======================
  readonly periodDate = signal<Date | null>(this.previousMonth());
  readonly baseLoading = signal(false);
  readonly baseError = signal<string | null>(null);
  readonly pendingBase = signal<{ base: SandboxBase; token: string } | null>(null);
  readonly base = signal<SandboxBase | null>(null);
  private token = '';

  // ====================== CU-004-002 CONFIGURACIÓN ======================
  readonly config = signal<SandboxConfiguration>({ ...EMPTY_CONFIG });
  readonly elementTab = signal<'sueldo' | 'gasto'>('sueldo');
  readonly selected = signal<string[]>([]);
  adjustmentForm = this.emptyAdjustment();
  readonly editingAdjustment = signal<number | null>(null);
  hypotheticalForm = this.emptyHypothetical();
  readonly editingHypothetical = signal<number | null>(null);
  readonly formError = signal<string | null>(null);
  layoffFrom = 1;

  readonly applyOptions = computed(() => [
    { label: `Seleccionados (${this.selected().length})`, value: 'seleccion' },
    { label: 'Todos los sueldos', value: 'sueldos' },
    { label: 'Todos los gastos', value: 'gastos' },
    { label: 'Sueldos y gastos', value: 'todo' },
    // Solo se ofrecen los criterios que existen en la base elegida.
    ...(['grupo', 'puesto', 'categoria'] as SandboxCriterion[])
      .filter((criterion) => this.criteriaOf(criterion).length)
      .map((criterion) => ({ label: `Por ${CRITERION_LABEL[criterion].toLowerCase()}…`, value: criterion })),
  ]);
  readonly typeOptions = [
    { label: 'Porcentaje (%)', value: 'porcentaje' },
    { label: 'Importe fijo', value: 'fijo' },
  ];
  readonly directionOptions = [
    { label: 'Aumento', value: 'aumento' },
    { label: 'Disminución', value: 'disminucion' },
  ];
  readonly currencyOptions = [
    { label: 'ARS', value: 'ARS' },
    { label: 'USD', value: 'USD' },
  ];

  // ====================== CU-004-003..005 SIMULACIÓN ======================
  readonly simulating = signal(false);
  readonly validationErrors = signal<SandboxValidationError[]>([]);
  readonly results = signal<SandboxResults | null>(null);
  private readonly resultsConfig = signal('');
  readonly stale = computed(() => !!this.results() && this.resultsConfig() !== JSON.stringify(this.config()));

  // ====================== CU-004-006 EXPLICACIÓN ======================
  readonly explanation = signal<SandboxExplanation | null>(null);
  readonly explaining = signal(false);
  readonly explanationError = signal<string | null>(null);
  readonly explanationStale = computed(
    () => !!this.explanation() && this.explanation()!.configuracion_huella !== this.results()?.configuracion_huella,
  );

  // ====================== CU-004-002-002 PROPUESTA IA ======================
  readonly proposeVisible = signal(false);
  instruction = '';
  readonly proposing = signal(false);
  readonly proposal = signal<SandboxProposal | null>(null);
  readonly proposalError = signal<string | null>(null);
  readonly acceptedAdjustments = signal<boolean[]>([]);
  readonly acceptedHypotheticals = signal<boolean[]>([]);
  readonly acceptedLayoffs = signal<boolean[]>([]);
  acceptSupuestos = true;
  acceptHorizon = true;
  acceptInflation = true;

  // ====================== CU-004-007 GUARDAR / ESCENARIOS ======================
  readonly scenarioId = signal<number | null>(null);
  readonly scenarioName = signal<string | null>(null);
  readonly saveVisible = signal(false);
  readonly saving = signal(false);
  saveForm = { nombre: '', descripcion: '', modo: 'actualizar' as 'actualizar' | 'nuevo' };
  readonly scenariosVisible = signal(false);
  readonly scenarios = signal<SandboxScenarioSummary[]>([]);
  readonly scenariosLoading = signal(false);

  // ====================== CU-004-005-001 COMPARAR ======================
  readonly compareVisible = signal(false);
  readonly compareSelection = signal<number[]>([]);
  readonly comparing = signal(false);
  readonly comparison = signal<SandboxComparison | null>(null);
  readonly compareError = signal<string | null>(null);
  readonly comparableScenarios = computed(() =>
    this.scenarios().filter(
      (item) => item.periodo === this.base()?.periodo && item.id !== this.scenarioId() && (item.horizonte ?? 1) === this.config().horizonte,
    ),
  );

  // ====================== DERIVADOS ======================
  readonly visibleElements = computed(() => (this.base()?.elementos ?? []).filter((e) => e.tipo === this.elementTab()));
  readonly counts = computed(() => {
    const elementos = this.base()?.elementos ?? [];
    return {
      sueldos: elementos.filter((e) => e.tipo === 'sueldo').length,
      gastos: elementos.filter((e) => e.tipo === 'gasto').length,
    };
  });
  readonly allVisibleSelected = computed(() => {
    const visible = this.visibleElements();
    return visible.length > 0 && visible.every((e) => this.selected().includes(e.clave));
  });
  /** clave del elemento -> índices de los ajustes (tramos) que lo afectan */
  readonly adjustedBy = computed(() => {
    const map = new Map<string, number[]>();
    this.config().ajustes.forEach((ajuste, index) =>
      this.affected(ajuste).forEach((key) => map.set(key, [...(map.get(key) ?? []), index])),
    );
    return map;
  });
  /** clave del sueldo -> mes de la baja simulada */
  readonly layoffOf = computed(() => new Map(this.config().bajas.map((b) => [b.clave, b.desde])));
  readonly selectedSalaries = computed(() =>
    this.selected().filter((key) => this.base()?.elementos.some((e) => e.clave === key && e.tipo === 'sueldo')),
  );
  /** Opciones de horizonte: 1 a 12 meses desde el período de base. */
  readonly horizonOptions = computed(() =>
    Array.from({ length: MAX_HORIZON }, (_, i) => ({
      value: i + 1,
      label: i === 0 ? `1 mes (${this.monthPeriod(1)})` : `${i + 1} meses (${this.monthPeriod(1)} a ${this.monthPeriod(i + 1)})`,
    })),
  );
  /** Meses del horizonte actual, para elegir desde cuándo rige cada cambio. */
  readonly monthOptions = computed(() =>
    Array.from({ length: this.config().horizonte }, (_, i) => ({ value: i + 1, label: this.monthLabel(i + 1) })),
  );
  readonly generalErrors = computed(() =>
    this.validationErrors().filter((e) => e.indice === null && e.seccion !== 'horizonte'),
  );
  readonly horizonErrors = computed(() =>
    this.validationErrors().filter((e) => e.seccion === 'horizonte').map((e) => e.mensaje),
  );

  ngOnInit(): void {
    void this.checkAi();
  }

  async checkAi(): Promise<void> {
    try {
      this.aiAvailable.set((await firstValueFrom(this.api.getSandboxAiStatus())).disponible);
    } catch {
      this.aiAvailable.set(false);
    }
  }

  // ====================== BASE ======================

  async loadBase(): Promise<void> {
    const period = this.toPeriod(this.periodDate());

    if (!period) {
      this.baseError.set('Seleccioná el período de referencia.');
      return;
    }

    this.baseLoading.set(true);
    this.baseError.set(null);
    this.pendingBase.set(null);

    try {
      this.pendingBase.set(await firstValueFrom(this.api.getSandboxBase(period)));
    } catch (error) {
      this.baseError.set(this.apiError(error, 'No se pudo obtener la situación de base. Volvé a intentarlo.'));
    } finally {
      this.baseLoading.set(false);
    }
  }

  confirmBase(): void {
    const pending = this.pendingBase();

    if (!pending) return;

    this.startScenario(pending.base, pending.token, { ...EMPTY_CONFIG }, null, null);
    this.pendingBase.set(null);
  }

  newScenario(): void {
    this.base.set(null);
    this.pendingBase.set(null);
    this.config.set({ ...EMPTY_CONFIG });
    this.results.set(null);
    this.explanation.set(null);
    this.validationErrors.set([]);
    this.scenarioId.set(null);
    this.scenarioName.set(null);
  }

  private startScenario(base: SandboxBase, token: string, config: SandboxConfiguration, id: number | null, name: string | null): void {
    this.base.set(base);
    this.token = token;
    // Escenarios anteriores al horizonte no traen estos campos.
    this.config.set({ ...EMPTY_CONFIG, ...structuredClone(config) });
    this.selected.set([]);
    this.layoffFrom = 1;
    this.results.set(null);
    this.resultsConfig.set('');
    this.explanation.set(null);
    this.validationErrors.set([]);
    this.scenarioId.set(id);
    this.scenarioName.set(name);
    this.adjustmentForm = this.emptyAdjustment();
    this.hypotheticalForm = this.emptyHypothetical();
    this.elementTab.set(base.elementos.some((e) => e.tipo === 'sueldo') ? 'sueldo' : 'gasto');
  }

  // ====================== SELECCIÓN ======================

  toggle(key: string): void {
    this.selected.update((list) => (list.includes(key) ? list.filter((k) => k !== key) : [...list, key]));
  }

  toggleAllVisible(): void {
    const keys = this.visibleElements().map((e) => e.clave);
    const all = this.allVisibleSelected();
    this.selected.update((list) => (all ? list.filter((k) => !keys.includes(k)) : [...new Set([...list, ...keys])]));
  }

  // ====================== AJUSTES ======================

  saveAdjustment(): void {
    const form = this.adjustmentForm;
    const value = this.number(form.valor);

    if (form.aplicar === 'seleccion' && !this.selected().length) {
      this.formError.set('Seleccioná en la tabla los elementos a modificar o elegí otro alcance.');
      return;
    }
    if (this.isCriterion(form.aplicar) && !form.criterio) {
      this.formError.set(`Elegí ${form.aplicar === 'categoria' ? 'la categoría' : 'el ' + form.aplicar} al que se aplica el ajuste.`);
      return;
    }
    if (value === null || value <= 0) {
      this.formError.set('Ingresá un valor numérico mayor que cero.');
      return;
    }

    const alcance: SandboxScope = form.aplicar === 'seleccion' ? 'elementos' : form.aplicar;
    const ajuste: SandboxAdjustment = {
      alcance,
      elementos: alcance === 'elementos' ? [...this.selected()] : [],
      criterio: this.isCriterion(alcance) ? form.criterio : null,
      desde: form.desde,
      tipo: form.tipo,
      sentido: form.sentido,
      valor: String(value),
      origen: 'manual',
    };
    ajuste.moneda = form.tipo === 'fijo' ? this.currencyOf(ajuste) : null;
    const editing = this.editingAdjustment();

    this.config.update((config) => {
      const ajustes = [...config.ajustes];
      editing === null ? ajustes.push(ajuste) : (ajustes[editing] = ajuste);
      return { ...config, ajustes };
    });

    this.formError.set(null);
    this.editingAdjustment.set(null);
    this.selected.set([]);
    this.adjustmentForm = this.emptyAdjustment();
  }

  editAdjustment(index: number): void {
    const ajuste = this.config().ajustes[index];
    this.editingAdjustment.set(index);
    this.selected.set(ajuste.alcance === 'elementos' ? [...ajuste.elementos] : []);
    this.adjustmentForm = {
      aplicar: ajuste.alcance === 'elementos' ? 'seleccion' : ajuste.alcance,
      criterio: ajuste.criterio ?? '',
      desde: ajuste.desde ?? 1,
      tipo: ajuste.tipo,
      sentido: ajuste.sentido,
      valor: ajuste.valor,
    };
  }

  cancelAdjustmentEdit(): void {
    this.editingAdjustment.set(null);
    this.selected.set([]);
    this.adjustmentForm = this.emptyAdjustment();
    this.formError.set(null);
  }

  removeAdjustment(index: number): void {
    this.config.update((config) => ({ ...config, ajustes: config.ajustes.filter((_, i) => i !== index) }));
    if (this.editingAdjustment() !== null) this.cancelAdjustmentEdit();
  }

  // ====================== EMPLEADOS HIPOTÉTICOS (CU-004-002-001) ======================

  saveHypothetical(): void {
    const form = this.hypotheticalForm;
    const amount = this.number(form.importe);

    if (!form.nombre.trim()) {
      this.formError.set('Ingresá una identificación para el empleado hipotético.');
      return;
    }
    if (amount === null || amount <= 0) {
      this.formError.set('El importe salarial del empleado hipotético debe ser mayor que cero.');
      return;
    }

    const item = { nombre: form.nombre.trim(), importe: String(amount), moneda: form.moneda, desde: form.desde, origen: 'manual' as const };
    const editing = this.editingHypothetical();

    this.config.update((config) => {
      const hipoteticos = [...config.hipoteticos];
      editing === null ? hipoteticos.push(item) : (hipoteticos[editing] = item);
      return { ...config, hipoteticos };
    });

    this.formError.set(null);
    this.editingHypothetical.set(null);
    this.hypotheticalForm = this.emptyHypothetical();
  }

  editHypothetical(index: number): void {
    const item = this.config().hipoteticos[index];
    this.editingHypothetical.set(index);
    this.hypotheticalForm = { nombre: item.nombre, importe: item.importe, moneda: item.moneda, desde: item.desde ?? 1 };
  }

  removeHypothetical(index: number): void {
    this.config.update((config) => ({ ...config, hipoteticos: config.hipoteticos.filter((_, i) => i !== index) }));
    this.editingHypothetical.set(null);
    this.hypotheticalForm = this.emptyHypothetical();
  }

  setAssumptions(value: string): void {
    this.config.update((config) => ({ ...config, supuestos: value }));
  }

  // ====================== HORIZONTE Y BAJAS ======================

  setHorizon(value: number): void {
    this.config.update((config) => ({ ...config, horizonte: value }));
  }

  setInflation(value: string): void {
    this.config.update((config) => ({ ...config, inflacion_gastos: value }));
  }

  /** Da de baja los sueldos seleccionados desde el mes elegido (reemplaza una baja anterior del mismo empleado). */
  addLayoffs(): void {
    const keys = this.selectedSalaries();

    if (!keys.length) {
      this.formError.set('Seleccioná en la pestaña Sueldos los empleados a dar de baja.');
      return;
    }

    this.config.update((config) => ({
      ...config,
      bajas: [
        ...config.bajas.filter((b) => !keys.includes(b.clave)),
        ...keys.map((clave) => ({ clave, desde: this.layoffFrom, origen: 'manual' as const })),
      ],
    }));
    this.formError.set(null);
    this.selected.set([]);
    this.layoffFrom = 1;
  }

  removeLayoff(index: number): void {
    this.config.update((config) => ({ ...config, bajas: config.bajas.filter((_, i) => i !== index) }));
  }

  layoffName(baja: SandboxLayoff): string {
    return this.base()?.elementos.find((e) => e.clave === baja.clave)?.descripcion ?? baja.clave;
  }

  /** «Mes 3 · 10/2026» */
  monthLabel(month: number | undefined): string {
    return `Mes ${month ?? 1} · ${this.monthPeriod(month ?? 1)}`;
  }

  /** Período MM/AAAA del mes N del horizonte. */
  monthPeriod(month: number): string {
    const period = this.base()?.periodo;
    if (!period) return '';
    const [year, number] = period.split('-').map(Number);
    const total = year * 12 + number - 1 + month - 1;
    return `${String((total % 12) + 1).padStart(2, '0')}/${Math.floor(total / 12)}`;
  }

  // ====================== SIMULAR ======================

  async simulate(): Promise<void> {
    this.simulating.set(true);
    this.validationErrors.set([]);
    const snapshot = JSON.stringify(this.config());

    try {
      const results = await firstValueFrom(this.api.simulateSandbox(this.token, this.config()));

      // 6a de CU-004-004: si la configuración cambió mientras se calculaba, no se toma como vigente.
      if (snapshot !== JSON.stringify(this.config())) {
        this.toast('warn', 'La configuración cambió durante el cálculo. Volvé a simular.');
        return;
      }

      this.results.set(results);
      this.resultsConfig.set(snapshot);
      this.comparison.set(null);
      setTimeout(() => document.getElementById('sandbox-results')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    } catch (error) {
      if (error instanceof HttpErrorResponse && error.status === 422 && error.error?.errores) {
        this.validationErrors.set(error.error.errores);
        this.toast('error', 'El escenario tiene datos para corregir.');
      } else {
        this.toast('error', this.apiError(error, 'No se pudo completar la simulación. Volvé a intentarlo.'));
      }
    } finally {
      this.simulating.set(false);
    }
  }

  errorsFor(section: 'ajustes' | 'hipoteticos' | 'bajas', index: number): string[] {
    return this.validationErrors()
      .filter((e) => e.seccion === section && e.indice === index)
      .map((e) => e.mensaje);
  }

  // ====================== IA: PROPONER ======================

  openPropose(): void {
    this.proposal.set(null);
    this.proposalError.set(null);
    this.proposeVisible.set(true);
  }

  async propose(): Promise<void> {
    if (this.instruction.trim().length < 5) {
      this.proposalError.set('Describí los cambios que querés evaluar.');
      return;
    }

    this.proposing.set(true);
    this.proposalError.set(null);
    this.proposal.set(null);

    try {
      const proposal = await firstValueFrom(this.api.proposeSandboxChanges(this.token, this.config(), this.instruction));
      this.proposal.set(proposal);
      this.acceptedAdjustments.set(proposal.ajustes.map(() => true));
      this.acceptedHypotheticals.set(proposal.hipoteticos.map(() => true));
      this.acceptSupuestos = !!proposal.supuestos;
      this.acceptedLayoffs.set(proposal.bajas.map(() => true));
      this.acceptHorizon = true;
      this.acceptInflation = true;
    } catch (error) {
      if (error instanceof HttpErrorResponse && error.status === 503) this.aiAvailable.set(false);
      this.proposalError.set(this.apiError(error, 'No se pudo generar la propuesta.'));
    } finally {
      this.proposing.set(false);
    }
  }

  toggleAccepted(list: 'ajustes' | 'hipoteticos' | 'bajas', index: number): void {
    const target = { ajustes: this.acceptedAdjustments, hipoteticos: this.acceptedHypotheticals, bajas: this.acceptedLayoffs }[list];
    target.update((values) => values.map((value, i) => (i === index ? !value : value)));
  }

  /** Incorpora solo lo confirmado. Un ajuste "reemplaza" quita los ajustes previos que se superponen. */
  applyProposal(): void {
    const proposal = this.proposal();

    if (!proposal) return;

    const ajustes = proposal.ajustes.filter((_, i) => this.acceptedAdjustments()[i]);
    const hipoteticos = proposal.hipoteticos.filter((_, i) => this.acceptedHypotheticals()[i]);
    const bajas = proposal.bajas.filter((_, i) => this.acceptedLayoffs()[i]);

    this.config.update((config) => {
      // Un ajuste nuevo reemplaza a los anteriores sobre los mismos elementos y desde el mismo mes (otro mes es otro tramo).
      const nuevos = new Set(ajustes.flatMap((a) => this.affected(a).map((key) => `${key}@${a.desde ?? 1}`)));
      const conservados = config.ajustes.filter((a) => !this.affected(a).some((key) => nuevos.has(`${key}@${a.desde ?? 1}`)));
      const limpiar = (a: SandboxAdjustment): SandboxAdjustment => ({
        alcance: a.alcance, elementos: a.elementos, criterio: a.criterio ?? null, desde: a.desde ?? 1,
        tipo: a.tipo, sentido: a.sentido, valor: a.valor, moneda: a.moneda ?? null, descripcion: a.descripcion, origen: 'ia',
      });
      const clavesBaja = new Set(bajas.map((b) => b.clave));

      return {
        ...config,
        ajustes: [...conservados, ...ajustes.map(limpiar)],
        hipoteticos: [...config.hipoteticos, ...hipoteticos.map((h) => ({ ...h, origen: 'ia' as const }))],
        bajas: [...config.bajas.filter((b) => !clavesBaja.has(b.clave)), ...bajas.map((b) => ({ ...b, origen: 'ia' as const }))],
        horizonte: proposal.horizonte && this.acceptHorizon ? proposal.horizonte : config.horizonte,
        inflacion_gastos: proposal.inflacion_gastos && this.acceptInflation ? proposal.inflacion_gastos : config.inflacion_gastos,
        supuestos: this.acceptSupuestos && proposal.supuestos
          ? [config.supuestos, proposal.supuestos].filter(Boolean).join('\n')
          : config.supuestos,
      };
    });

    this.proposeVisible.set(false);
    this.toast('success', 'Cambios propuestos incorporados. Revisalos y simulá.');
  }

  // ====================== IA: EXPLICAR ======================

  async explain(): Promise<void> {
    if (this.stale()) {
      this.explanationError.set('Los resultados están desactualizados. Volvé a simular antes de pedir la explicación.');
      return;
    }

    this.explaining.set(true);
    this.explanationError.set(null);

    try {
      const ids = this.comparison()?.escenarios.map((e) => e.id) ?? [];
      this.explanation.set(await firstValueFrom(this.api.explainSandbox(this.token, this.config(), ids)));
    } catch (error) {
      if (error instanceof HttpErrorResponse && error.status === 503) this.aiAvailable.set(false);
      this.explanationError.set(this.apiError(error, 'No se pudo generar la explicación.'));
    } finally {
      this.explaining.set(false);
    }
  }

  // ====================== GUARDAR ======================

  openSave(): void {
    this.saveForm = { nombre: this.scenarioName() ?? '', descripcion: '', modo: this.scenarioId() ? 'actualizar' : 'nuevo' };
    this.saveVisible.set(true);
  }

  async save(): Promise<void> {
    const results = this.results();

    if (!this.saveForm.nombre.trim()) {
      this.toast('error', 'Ingresá un nombre para el escenario.');
      return;
    }
    if (!results || this.stale()) {
      this.toast('error', 'Los resultados están desactualizados. Volvé a simular antes de guardar.');
      return;
    }

    this.saving.set(true);

    try {
      const id = this.saveForm.modo === 'actualizar' ? this.scenarioId() : null;
      const saved = await firstValueFrom(
        this.api.saveSandboxScenario(
          {
            nombre: this.saveForm.nombre,
            descripcion: this.saveForm.descripcion,
            token: this.token,
            configuracion: this.config(),
            configuracion_huella: results.configuracion_huella,
            explicacion: this.explanationStale() ? null : this.explanation(),
          },
          id,
        ),
      );
      this.scenarioId.set(saved.id);
      this.scenarioName.set(saved.nombre);
      this.saveVisible.set(false);
      this.toast('success', `Escenario «${saved.nombre}» guardado.`);
    } catch (error) {
      this.toast('error', this.apiError(error, 'No se pudo guardar el escenario. Volvé a intentarlo.'));
    } finally {
      this.saving.set(false);
    }
  }

  // ====================== ESCENARIOS GUARDADOS ======================

  async openScenarios(): Promise<void> {
    this.scenariosVisible.set(true);
    await this.loadScenarios();
  }

  async loadScenarios(): Promise<void> {
    this.scenariosLoading.set(true);

    try {
      this.scenarios.set((await firstValueFrom(this.api.getSandboxScenarios())).escenarios);
    } catch (error) {
      this.toast('error', this.apiError(error, 'No se pudieron cargar los escenarios.'));
    } finally {
      this.scenariosLoading.set(false);
    }
  }

  async openScenario(id: number): Promise<void> {
    try {
      const scenario = await firstValueFrom(this.api.getSandboxScenario(id));
      this.startScenario(scenario.base, scenario.token, scenario.configuracion, scenario.id, scenario.nombre);
      this.results.set(scenario.resultados);
      this.resultsConfig.set(JSON.stringify(this.config()));
      this.explanation.set(scenario.explicacion);
      this.scenariosVisible.set(false);
    } catch (error) {
      this.toast('error', this.apiError(error, 'No se pudo abrir el escenario.'));
    }
  }

  async deleteScenario(item: SandboxScenarioSummary): Promise<void> {
    if (!confirm(`¿Eliminar el escenario «${item.nombre}»? Esta acción no se puede deshacer.`)) return;

    try {
      await firstValueFrom(this.api.deleteSandboxScenario(item.id));
      if (this.scenarioId() === item.id) {
        this.scenarioId.set(null);
        this.scenarioName.set(null);
      }
      await this.loadScenarios();
      this.toast('success', 'Escenario eliminado.');
    } catch (error) {
      this.toast('error', this.apiError(error, 'No se pudo eliminar el escenario.'));
    }
  }

  // ====================== COMPARAR ======================

  async openCompare(): Promise<void> {
    this.compareSelection.set([]);
    this.compareError.set(null);
    this.compareVisible.set(true);
    await this.loadScenarios();
  }

  toggleCompare(id: number): void {
    this.compareSelection.update((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]));
  }

  async compare(): Promise<void> {
    this.comparing.set(true);
    this.compareError.set(null);

    try {
      this.comparison.set(
        await firstValueFrom(this.api.compareSandbox(this.token, this.config(), this.compareSelection(), this.scenarioId())),
      );
      this.compareVisible.set(false);
    } catch (error) {
      const descartados = error instanceof HttpErrorResponse ? error.error?.descartados : null;
      this.compareError.set(
        this.apiError(error, 'No se pudo generar la comparación.') +
          (descartados?.length ? ' ' + descartados.map((d: { nombre: string; motivo: string }) => `${d.nombre}: ${d.motivo}`).join(' ') : ''),
      );
    } finally {
      this.comparing.set(false);
    }
  }

  // ====================== FORMATO ======================

  currencies(results: SandboxResults): string[] {
    return Object.keys(results.indicadores);
  }

  affected(ajuste: SandboxAdjustment): string[] {
    const elementos = this.base()?.elementos ?? [];
    if (ajuste.alcance === 'sueldos') return elementos.filter((e) => e.tipo === 'sueldo').map((e) => e.clave);
    if (ajuste.alcance === 'gastos') return elementos.filter((e) => e.tipo === 'gasto').map((e) => e.clave);
    if (ajuste.alcance === 'todo') return elementos.map((e) => e.clave);
    if (this.isCriterion(ajuste.alcance)) {
      const criterion = ajuste.alcance;
      return elementos
        .filter((e) => e.tipo === CRITERION_TYPE[criterion] && !!ajuste.criterio && e[criterion] === ajuste.criterio)
        .map((e) => e.clave);
    }
    return ajuste.elementos;
  }

  describe(ajuste: SandboxAdjustment): string {
    const sign = ajuste.sentido === 'aumento' ? '+' : '−';
    const value = ajuste.tipo === 'porcentaje'
      ? `${sign}${this.formatNumber(ajuste.valor)} %`
      : `${sign}${this.formatAmount(ajuste.valor, ajuste.moneda ?? 'ARS')} fijo`;
    const scope = {
      sueldos: 'todos los sueldos',
      gastos: 'todos los gastos',
      todo: 'sueldos y gastos',
      grupo: `grupo «${ajuste.criterio}»`,
      puesto: `puesto «${ajuste.criterio}»`,
      categoria: `gastos de «${ajuste.criterio}»`,
      elementos: this.affectedNames(ajuste),
    }[ajuste.alcance];
    const from = (ajuste.desde ?? 1) > 1 ? ` · desde ${this.monthLabel(ajuste.desde).toLowerCase()}` : '';
    return `${value} · ${scope}${from}`;
  }

  private affectedNames(ajuste: SandboxAdjustment): string {
    const names = ajuste.elementos.map((key) => this.base()?.elementos.find((e) => e.clave === key)?.descripcion ?? key);
    return names.length > 2 ? `${names.slice(0, 2).join(', ')} y ${names.length - 2} más` : names.join(', ');
  }

  adjustmentLabel(element: SandboxElement): string | null {
    const indexes = this.adjustedBy().get(element.clave);
    if (!indexes) return null;
    return `${indexes.length > 1 ? 'Ajustes' : 'Ajuste'} ${indexes.map((i) => i + 1).join(', ')}`;
  }

  trendIcon(variation: { tendencia: string }): string {
    return variation.tendencia === 'aumento'
      ? 'pi pi-arrow-up-right'
      : variation.tendencia === 'disminucion'
        ? 'pi pi-arrow-down-right'
        : 'pi pi-minus';
  }

  formatAmount(value: string | number | null | undefined, currency = 'ARS'): string {
    return new Intl.NumberFormat('es-AR', { style: 'currency', currency, maximumFractionDigits: 2 }).format(Number(value ?? 0));
  }

  formatDifference(variation: SandboxVariation, currency: string): string {
    const value = Number(variation.diferencia);
    return `${value > 0 ? '+' : ''}${this.formatAmount(value, currency)}`;
  }

  formatPercent(value: string | null): string {
    if (value === null) return '% no calculable';
    const number = Number(value);
    return `${number > 0 ? '+' : ''}${number.toLocaleString('es-AR', { maximumFractionDigits: 2 })} %`;
  }

  formatNumber(value: string): string {
    return Number(value).toLocaleString('es-AR', { maximumFractionDigits: 2 });
  }

  formatPeriod(period: string | undefined): string {
    if (!period) return '';
    const [year, month] = period.split('-');
    return `${month}/${year}`;
  }

  formatDateTime(value: string | undefined): string {
    return value ? new Date(value).toLocaleString('es-AR', { dateStyle: 'short', timeStyle: 'short' }) : '';
  }

  indicatorLabel(key: string): string {
    return { sueldos: 'Sueldos', gastos: 'Gastos', total: 'Total' }[key] ?? key;
  }

  // ====================== PRIVADOS ======================

  criteriaOf(criterion: SandboxCriterion): string[] {
    return this.base()?.criterios?.[criterion] ?? [];
  }

  criterionLabel(scope: ApplyTo): string {
    return this.isCriterion(scope) ? CRITERION_LABEL[scope] : '';
  }

  isCriterion(scope: string): scope is SandboxCriterion {
    return scope in CRITERION_TYPE;
  }

  /** Detalle de cada fila: grupo y puesto para sueldos, categoría para gastos. */
  elementDetail(element: SandboxElement): string {
    if (element.tipo === 'gasto') return element.categoria ?? element.detalle;
    const parts = [element.grupo && `Grupo ${element.grupo}`, element.puesto].filter(Boolean);
    return parts.length ? parts.join(' · ') : 'Sin grupo ni puesto';
  }

  private currencyOf(ajuste: SandboxAdjustment): string | null {
    const keys = new Set(this.affected(ajuste));
    const elements = (this.base()?.elementos ?? []).filter((e) => keys.has(e.clave));
    const currencies = new Set(elements.map((e) => e.moneda));
    return currencies.size === 1 ? [...currencies][0] : null;
  }

  private emptyAdjustment() {
    return {
      aplicar: 'seleccion' as ApplyTo,
      criterio: '',
      desde: 1,
      tipo: 'porcentaje' as SandboxAdjustmentType,
      sentido: 'aumento' as SandboxDirection,
      valor: '',
    };
  }

  private emptyHypothetical() {
    return { nombre: '', importe: '', moneda: 'ARS' as SandboxCurrency, desde: 1 };
  }

  /** Acepta "10", "10.5", "10,5", "900000", "900.000" y "1.234,56". */
  private number(value: string | number): number | null {
    let text = String(value ?? '').trim().replace(/\s/g, '');
    if (!text) return null;
    if (text.includes(',')) text = text.replace(/\./g, '').replace(',', '.');
    else if (/^\d{1,3}(\.\d{3})+$/.test(text)) text = text.replace(/\./g, '');
    const number = Number(text);
    return Number.isFinite(number) ? number : null;
  }

  private previousMonth(): Date {
    const today = new Date();
    return new Date(today.getFullYear(), today.getMonth() - 1, 1);
  }

  private toPeriod(value: Date | null): string | null {
    return value ? `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, '0')}` : null;
  }

  private apiError(error: unknown, fallback: string): string {
    return error instanceof HttpErrorResponse && error.error?.detail ? error.error.detail : fallback;
  }

  private toast(severity: 'success' | 'error' | 'warn', detail: string): void {
    const summary = { success: 'Correcto', error: 'Error', warn: 'Atención' }[severity];
    this.messages.add({ severity, summary, detail, life: 4000 });
  }
}
