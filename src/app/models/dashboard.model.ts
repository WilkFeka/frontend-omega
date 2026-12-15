export type DashboardRubroKey = 'sueldos' | 'reintegros' | 'prestamos' | 'gastos';

/** Importes por moneda, tal como los devuelve importePorMoneda() del Composite. */
export type AmountsByCurrency = Record<string, string>;

export interface Variation {
  actual: string;
  anterior: string;
  diferencia: string;
  porcentaje: string | null;
}

export interface DashboardKpi {
  periodo: string;
  anterior: string | null;
  variaciones: Record<string, Variation> | null;
}

export interface DashboardRubro {
  clave: DashboardRubroKey;
  nombre: string;
  componente: string;
  error: string | null;
  con_datos: boolean;
  monedas: string[];
  serie: { periodo: string; importes: AmountsByCurrency }[];
  total: AmountsByCurrency;
  kpi: DashboardKpi | null;
}

export interface DashboardFilters {
  empleado: number | null;
  grupo: number | null;
  cargo: number | null;
  desde: string | null;
  hasta: string | null;
}

export interface DashboardResponse {
  filtros: DashboardFilters;
  filtros_descripcion: string[];
  sin_coincidencias: boolean;
  periodos: string[];
  rubros: DashboardRubro[];
}

export interface DashboardOption {
  id: number;
  nombre: string;
  activo?: boolean;
}

export interface DashboardOptions {
  empleados: DashboardOption[];
  grupos: DashboardOption[];
  cargos: DashboardOption[];
}

export interface BreakdownComponent {
  clave: string;
  descripcion: string;
  variaciones: Record<string, Variation>;
}

export interface DashboardBreakdown {
  rubro: DashboardRubroKey;
  nombre: string;
  componente: string;
  periodo: string;
  anterior: string;
  componentes: BreakdownComponent[];
  total: Record<string, Variation>;
}

export interface DashboardReceipt {
  id: number;
  nombre: string;
  content_type: string;
  size: number;
}

export interface DashboardMovement {
  id: number;
  rubro: DashboardRubroKey;
  fecha: string;
  persona: string;
  concepto: string;
  detalle: string;
  moneda: string;
  importe: string;
  comprobantes: DashboardReceipt[];
}

export interface DashboardMovements {
  rubro: DashboardRubroKey;
  nombre: string;
  periodo: string;
  total: AmountsByCurrency;
  movimientos: DashboardMovement[];
}
