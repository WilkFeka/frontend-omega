export interface EmployeeGroup {
  id: number;
  nombre: string;
  employee_count: number;
}

export interface EmployeePosition {
  id: number;
  nombre: string;
  employee_count: number;
}

export type EmployeeStatus = 'ACTIVO' | 'INACTIVO';

export interface Employee {
  id: number;
  nombre: string;
  apellido: string;
  direccion: string | null;
  matricula: string | null;
  gremio: string | null;
  telefono: string | null;
  fecha_nacimiento: string;
  fecha_ingreso: string | null;
  fecha_baja: string | null;
  estado: EmployeeStatus;
  group: Pick<EmployeeGroup, 'id' | 'nombre'> | null;
  position: Pick<EmployeePosition, 'id' | 'nombre'> | null;
}

export interface EmployeeOption {
  id: number;
  nombre: string;
  activo: boolean;
}

export interface EmployeeListResponse {
  count: number;
  total: number;
  gremios: string[];
  employees: Employee[];
}

/** Errores de validación por campo devueltos por la API (CU-001-001-001). */
export type FieldErrors = Record<string, string>;

export interface DeactivateEmployeeRequest {
  fecha_baja?: string | null;
}

export interface CreateEmployeeRequest {
  nombre: string;
  apellido: string;
  fecha_nacimiento: string;
  direccion?: string | null;
  matricula?: string | null;
  gremio?: string | null;
  telefono?: string | null;
  fecha_ingreso?: string | null;
  group_id?: number | null;
  position_id?: number | null;
}

export interface UpdateEmployeeRequest {
  nombre?: string;
  apellido?: string;
  fecha_nacimiento?: string;
  direccion?: string | null;
  matricula?: string | null;
  gremio?: string | null;
  telefono?: string | null;
  fecha_ingreso?: string | null;
  group_id?: number | null;
  position_id?: number | null;
}

export interface EmployeeGroupListResponse {
  count: number;
  groups: EmployeeGroup[];
}

export interface EmployeeGroupRequest {
  nombre: string;
}

export interface EmployeePositionListResponse {
  count: number;
  positions: EmployeePosition[];
}

export interface EmployeePositionRequest {
  nombre: string;
}
