import { SectionKey } from '../services/auth';

export interface TenantSummary {
  id: number;
  name: string;
  slug: string;
}

export interface User {
  id: number;
  username: string;
  email: string;

  first_name: string;
  last_name: string;

  user_active: boolean;
  membership_active: boolean;

  is_staff: boolean;
  is_superuser: boolean;

  employee: LinkedEmployee | null;
  secciones: SectionKey[];
  grupos: { id: number; nombre: string }[];
  secciones_efectivas: SectionKey[];
}

export interface LinkedEmployee {
  id: number;
  nombre: string;
  apellido: string;
  estado: string;
}

export interface UserListResponse {
  tenant: TenantSummary;
  count: number;
  users: User[];
}

export interface CreateUserRequest {
  username: string;
  email: string;
  password: string;

  first_name: string;
  last_name: string;

  is_staff: boolean;

  employee_id: number | null;
  secciones: SectionKey[];
  grupos: number[];
}

export interface UpdateUserRequest {
  username?: string;
  email?: string;
  password?: string;

  first_name?: string;
  last_name?: string;

  is_staff?: boolean;
  user_active?: boolean;
  membership_active?: boolean;

  employee_id?: number | null;
  secciones?: SectionKey[];
  grupos?: number[];
}

// ====================== PERMISOS ======================

export interface SectionInfo {
  clave: SectionKey;
  nombre: string;
  descripcion: string;
  icono: string;
}

export interface PermissionGroup {
  id: number;
  nombre: string;
  descripcion: string;
  secciones: SectionKey[];
  miembros: { id: number; username: string }[];
}

export interface PermissionGroupRequest {
  nombre: string;
  descripcion: string;
  secciones: SectionKey[];
}