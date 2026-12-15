export type SandboxCriterion = 'grupo' | 'puesto' | 'categoria';
export type SandboxScope = 'elementos' | 'sueldos' | 'gastos' | 'todo' | SandboxCriterion;
export type SandboxAdjustmentType = 'porcentaje' | 'fijo';
export type SandboxDirection = 'aumento' | 'disminucion';
export type SandboxCurrency = 'ARS' | 'USD';
export type SandboxTrend = 'aumento' | 'disminucion' | 'sin_cambios';

export interface SandboxElement {
  clave: string;
  tipo: 'sueldo' | 'gasto';
  descripcion: string;
  detalle: string;
  moneda: string;
  importe: string;
  grupo?: string | null;
  puesto?: string | null;
  categoria?: string;
}

export interface SandboxTotals {
  sueldos: string;
  gastos: string;
  total: string;
}

export interface SandboxBase {
  periodo: string;
  obtenida_at: string;
  elementos: SandboxElement[];
  /** Grupos, puestos y categorías presentes en la base (alcances disponibles). */
  criterios?: Record<SandboxCriterion, string[]>;
  totales: Record<string, SandboxTotals>;
}

export interface SandboxAdjustment {
  alcance: SandboxScope;
  elementos: string[];
  /** Nombre del grupo, puesto o categoría cuando el alcance es uno de ellos. */
  criterio?: string | null;
  /** Mes del horizonte desde el que rige (1 = período de base). */
  desde?: number;
  tipo: SandboxAdjustmentType;
  sentido: SandboxDirection;
  valor: string;
  moneda?: string | null;
  descripcion?: string;
  origen?: 'manual' | 'ia';
  modo?: 'agrega' | 'reemplaza';
  resumen?: string;
}

export interface SandboxHypothetical {
  nombre: string;
  importe: string;
  moneda: SandboxCurrency;
  desde?: number;
  origen?: 'manual' | 'ia';
}

/** Baja simulada: el sueldo deja de pagarse desde el mes indicado. */
export interface SandboxLayoff {
  clave: string;
  desde: number;
  origen?: 'manual' | 'ia';
}

export interface SandboxConfiguration {
  ajustes: SandboxAdjustment[];
  hipoteticos: SandboxHypothetical[];
  bajas: SandboxLayoff[];
  supuestos: string;
  /** Meses a proyectar (1 a 12). */
  horizonte: number;
  /** % mensual acumulativo sobre los gastos, desde el mes 2. */
  inflacion_gastos: string;
}

export interface SandboxVariation {
  base: string;
  simulado: string;
  diferencia: string;
  porcentaje: string | null;
  tendencia: SandboxTrend;
}

export type SandboxIndicators = Record<string, Record<'sueldos' | 'gastos' | 'total', SandboxVariation>>;

export interface SandboxResultElement extends SandboxVariation {
  clave: string;
  tipo: 'sueldo' | 'gasto';
  descripcion: string;
  moneda: string;
  ajuste: { indice: number; indices: number[]; descripcion: string } | null;
  baja: number | null;
  efectos: { ajustes: string; baja: string; inflacion: string };
}

export interface SandboxMonth {
  mes: number;
  periodo: string;
  indicadores: SandboxIndicators;
}

export interface SandboxResults {
  periodo: string;
  base_obtenida_at: string;
  base_huella: string;
  configuracion_huella: string;
  reglas: { version: string; descripcion: string[] };
  calculado_at: string;
  horizonte: number;
  hasta: string;
  elementos: SandboxResultElement[];
  hipoteticos: { nombre: string; moneda: string; importe: string; desde: number; acumulado: string }[];
  meses: SandboxMonth[];
  /** Acumulado del horizonte. */
  indicadores: SandboxIndicators;
}

export interface SandboxValidationError {
  seccion: 'ajustes' | 'hipoteticos' | 'bajas' | 'horizonte';
  indice: number | null;
  campo: string | null;
  mensaje: string;
}

export interface SandboxProposal {
  aclaracion: string | null;
  no_admitidas: string[];
  ajustes: SandboxAdjustment[];
  hipoteticos: SandboxHypothetical[];
  bajas: SandboxLayoff[];
  /** Solo viene si la propuesta cambia el horizonte actual. */
  horizonte: number | null;
  inflacion_gastos: string | null;
  supuestos: string;
}

export interface SandboxExplanation {
  texto: string;
  configuracion_huella: string;
  periodo: string;
  monedas: string[];
  escenarios: string[];
  /** Cifras calculadas por el sistema (la IA no escribe importes). */
  cifras?: string[];
}

export interface SandboxScenarioSummary {
  id: number;
  nombre: string;
  descripcion: string;
  periodo: string;
  reglas_version: string;
  indicadores: SandboxIndicators;
  ajustes: number;
  hipoteticos: number;
  bajas: number;
  horizonte: number;
  creado_por: string | null;
  updated_at: string;
}

export interface SandboxScenario extends SandboxScenarioSummary {
  base: SandboxBase;
  token: string;
  configuracion: SandboxConfiguration;
  resultados: SandboxResults;
  explicacion: SandboxExplanation | null;
}

export interface SandboxComparison {
  actual: SandboxIndicators;
  escenarios: {
    id: number;
    nombre: string;
    descripcion: string;
    configuracion: SandboxConfiguration;
    indicadores: SandboxIndicators;
  }[];
  descartados: { id: number; nombre: string; motivo: string }[];
}
