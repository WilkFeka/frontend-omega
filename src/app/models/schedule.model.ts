export interface ScheduleEmployee {
  id: number;
  nombre: string;
  apellido: string;
  gremio: string | null;
  estado: 'ACTIVO' | 'INACTIVO';
  fecha_ingreso: string | null;
  fecha_baja: string | null;
  group: { id: number; nombre: string } | null;
  position: { id: number; nombre: string } | null;
}

export interface WorkShift {
  id: number;
  employee_id: number;
  fecha: string;
  hora_inicio: string;
  hora_fin: string;
  horas: string | number;
  termina_al_dia_siguiente: boolean;
  origen: 'MANUAL' | 'ALEATORIO';
}

export interface ScheduleVacation {
  id: number;
  employee_id: number;
  fecha_inicio: string;
  fecha_fin: string;
}

export interface ScheduleMonthResponse {
  mes: string;
  employees: ScheduleEmployee[];
  shifts: WorkShift[];
  vacations: ScheduleVacation[];
}

export interface ShiftAssignment {
  fecha: string;
  hora_inicio: string;
  horas: number;
}

export interface EmployeeScheduleResponse {
  employee_id: number;
  mes: string;
  shifts: WorkShift[];
}

export interface RandomScheduleRequest {
  mes: string;
  empleados: number[];
  dias_semana: number[];
  dias_por_semana: number;
  horas: number;
  hora_inicio: string;
  reemplazar: boolean;
}

export interface RandomScheduleResponse {
  mes: string;
  created: number;
  employees: number;
  skipped_days: number;
}
