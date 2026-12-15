export type SalaryStatus = 'LIQUIDADO' | 'ANULADO';

export interface SalaryEmployee {
  id: number;
  nombre: string;
  apellido: string;
  matricula: string | null;
  gremio: string | null;
  group: { id: number; nombre: string } | null;
}

export interface SalaryDiscount {
  id: number;
  descripcion: string;
  importe: string;
}

export interface SalaryAdditional {
  id: number;
  descripcion: string;
  importe: string;
}

export type SalaryGarnishmentType = 'EMBARGO' | 'SUSPENSION';
export interface SalaryGarnishment {
  id: number;
  type: SalaryGarnishmentType;
  beneficiary_name: string;
  beneficiary_document: string;
  payment_reference: string;
  bank_account: string;
  importe: string;
  transferred: boolean;
  transfer_date: string | null;
  notes: string;
}
export interface SalaryGarnishmentRequest {
  type: SalaryGarnishmentType;
  beneficiary_name: string;
  beneficiary_document: string;
  payment_reference: string;
  bank_account: string;
  importe: string;
  transferred: boolean;
  transfer_date: string | null;
  notes: string;
}

export interface Salary {
  id: number;
  employee: SalaryEmployee;

  periodo: string;
  fecha_liquidacion: string;
  fecha_pago_prevista: string | null;

  importe_recibo: string;

  descuentos_total: string;
  adicionales_total: string;
  transferencia_real: string;

  ajuste_efectivo: string;
  efectivo: string;

  sueldo_total: string;
  importe_final: string;
  garnishments_total: string;
  pending_garnishments_total: string;
  transferred_garnishments_total: string;
  company_total_outflow: string;

  estado: SalaryStatus;
  moneda: string;

  recibo_entregado: boolean;
  fecha_entrega_recibo: string | null;
  recibo_firmado: boolean;
  transferencia_realizada: boolean;
  efectivo_entregado: boolean;

  observaciones: string;
  anulado: boolean;

  created_at: string;
  updated_at: string;

  discounts?: SalaryDiscount[];
  additionals?: SalaryAdditional[];
  garnishments?: SalaryGarnishment[];
  documents?: SalaryDocument[];
}

export type SalaryDocumentType = 'COMPROBANTE' | 'OTRO';

export interface SalaryDocument {
  id: number;
  tipo: SalaryDocumentType;
  nombre: string;
  content_type: string;
  size: number;
  created_at: string;
}

export interface SalaryPeriodStatus {
  periodo: string;
  cerrado: boolean;
  cerrado_at: string | null;
  cerrado_por: string;
}

/** Motivo devuelto por la regla de la cadena de validación que rechazó la liquidación. */
export interface SalaryValidationReason {
  regla: 'obligatorios_y_formato' | 'sin_duplicado' | 'relacion_vigente' | 'periodo_habilitado';
  campo: string | null;
  mensaje: string;
}

export interface SalaryValidationError {
  detail: string;
  regla: SalaryValidationReason['regla'] | null;
  motivos: SalaryValidationReason[];
  errors: Record<string, string>;
}

export interface SalaryAmounts {
  moneda: string;
  importe_recibo: string;
  ajuste_efectivo: string;
  total_adicionales: string;
  total_descuentos: string;
  transferencia: string;
  importe_final: string;
  total_embargos: string;
  salida_empresa: string;
}

export interface SalaryExportFilters {
  periodo: string;
  formato: 'pdf' | 'xlsx';
  busqueda?: string;
  gremio?: string;
  grupo?: number | null;
  estado?: string;
  transferencia?: string;
  efectivo?: string;
  recibo?: string;
}

export interface SalaryMonthRow {
  employee: SalaryEmployee;
  salary: Salary | null;
}

export interface SalaryMonthResponse {
  periodo: string;
  estado_periodo: SalaryPeriodStatus;
  count: number;
  employees: SalaryMonthRow[];
}

export interface EmployeeSalaryResponse {
  employee: SalaryEmployee;
  periodo: string;
  estado_periodo: SalaryPeriodStatus;
  salary: Salary | null;
}

export interface CreateSalaryRequest {
  employee_id: number;
  periodo: string;

  importe_recibo: string;
  ajuste_efectivo: string;

  fecha_pago_prevista?: string | null;

  moneda: string;

  recibo_entregado: boolean;
  fecha_entrega_recibo?: string | null;
  recibo_firmado: boolean;
  transferencia_realizada?: boolean;
  efectivo_entregado?: boolean;

  observaciones: string;

  /** Conceptos incorporados al formulario antes de registrar (CU-002-004 / 005). */
  descuentos?: CreateSalaryDiscountRequest[];
  adicionales?: CreateSalaryAdditionalRequest[];
  embargos?: SalaryGarnishmentRequest[];
}

export interface CreatedSalary extends Salary {
  importes: SalaryAmounts;
}

export interface UpdateSalaryRequest {
  periodo?: string;

  importe_recibo?: string;
  ajuste_efectivo?: string;

  fecha_pago_prevista?: string | null;

  moneda?: string;

  recibo_entregado?: boolean;
  fecha_entrega_recibo?: string | null;
  recibo_firmado?: boolean;
  transferencia_realizada?: boolean;
  efectivo_entregado?: boolean;

  observaciones?: string;
  anulado?: boolean;
}

export interface CreateSalaryDiscountRequest {
  descripcion: string;
  importe: string;
}

export interface UpdateSalaryDiscountRequest {
  descripcion?: string;
  importe?: string;
}

export interface SalaryDiscountListResponse {
  count: number;
  discounts: SalaryDiscount[];
}

export interface CreateSalaryAdditionalRequest {
  descripcion: string;
  importe: string;
}

export interface UpdateSalaryAdditionalRequest {
  descripcion?: string;
  importe?: string;
}

export interface SalaryAdditionalListResponse {
  count: number;
  additionals: SalaryAdditional[];
}
