import { VacationBalance, VacationRequest } from './vacation.model';
import { ScheduleVacation, WorkShift } from './schedule.model';

export interface PortalEmployee {
  id: number;
  nombre: string;
  apellido: string;
  matricula: string | null;
  gremio: string | null;
  estado: 'ACTIVO' | 'INACTIVO';
  fecha_ingreso: string | null;
  group: string | null;
  position: string | null;
}

export interface PortalSummary {
  employee: PortalEmployee;
  saldo: VacationBalance;
  solicitudes: VacationRequest[];
}

export interface PortalSchedule {
  mes: string;
  shifts: WorkShift[];
  vacations: Omit<ScheduleVacation, 'employee_id'>[];
}

export interface PortalVacationRequest {
  fecha_inicio: string;
  fecha_fin: string;
  observaciones: string;
}
