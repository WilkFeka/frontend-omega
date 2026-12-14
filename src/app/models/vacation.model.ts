export type VacationStatus = 'PENDIENTE' | 'APROBADA' | 'RECHAZADA' | 'CANCELADA';

export interface VacationBalance {
  employee_id: number;
  anio: number;
  dias_asignados: number;
  dias_tomados: number;
  dias_disponibles: number;
}

export interface VacationRequest {
  id: number;
  employee: {
    id: number;
    nombre: string;
    apellido: string;
    estado: 'ACTIVO' | 'INACTIVO';
    group: string | null;
  };
  fecha_inicio: string;
  fecha_fin: string;
  dias: number;
  estado: VacationStatus;
  observaciones: string;
  motivo_rechazo: string;
  created_at: string;
  created_by: string | null;
  resolved_at: string | null;
  resolved_by: string | null;
  saldo?: VacationBalance;
}

export interface VacationRequestListResponse {
  count: number;
  counts: Record<VacationStatus, number>;
  requests: VacationRequest[];
}

export interface CreateVacationRequest {
  employee_id: number;
  fecha_inicio: string;
  fecha_fin: string;
  observaciones?: string;
}

export type VacationAction = 'aprobar' | 'rechazar' | 'cancelar';
