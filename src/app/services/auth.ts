import { Service, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, switchMap, tap } from 'rxjs';

export type SectionKey =
  | 'inicio'
  | 'dashboard'
  | 'sandbox'
  | 'empleados'
  | 'sueldos'
  | 'prestamos'
  | 'reintegro_iva'
  | 'gastos'
  | 'usuarios'
  | 'configuracion'
  | 'portal';

export interface SessionPermissions {
  administrador: boolean;
  secciones: SectionKey[];
  empleado: { id: number; nombre: string; apellido: string; estado: string } | null;
}

// Ruta de cada sección, en el orden en que se elige la pantalla inicial.
export const SECTION_ROUTES: Record<SectionKey, string> = {
  inicio: '/home',
  dashboard: '/dashboard',
  sandbox: '/sandbox',
  empleados: '/empleados',
  sueldos: '/sueldos',
  prestamos: '/prestamos',
  reintegro_iva: '/reintegro-iva',
  gastos: '/gastos',
  usuarios: '/usuarios',
  configuracion: '/configuracion',
  portal: '/portal'
};

export interface LoginResponse {
  id: number;
  username: string;
  email: string;
  permisos: SessionPermissions;
}

export interface User {
  id: number;
  username: string;
  email: string;
  is_staff: boolean;
  is_superuser: boolean;
}

export interface MeResponse {
  authenticated: boolean;
  user: User;
  permisos: SessionPermissions;
}

export interface LogoutResponse {
  detail: string;
}

@Service()
export class Auth {

  private readonly http = inject(HttpClient);

  // Permisos de la sesión actual: los completa el login y cada consulta a /me.
  readonly permissions = signal<SessionPermissions | null>(null);


  can(section: SectionKey): boolean {
    return this.permissions()?.secciones.includes(section) ?? false;
  }


  // Primera pantalla a la que puede entrar el usuario.
  defaultRoute(permissions = this.permissions()): string {
    const allowed = (Object.keys(SECTION_ROUTES) as SectionKey[])
      .filter(section => section !== 'configuracion')
      .find(section => permissions?.secciones.includes(section));

    return allowed ? SECTION_ROUTES[allowed] : '/sin-acceso';
  }

  login(
    username: string,
    password: string,
    rememberMe: boolean
  ): Observable<LoginResponse> {

    return this.csrf().pipe(
      switchMap(() =>
        this.http.post<LoginResponse>(
          '/api/auth/login/',
          {
            username,
            password,
            remember_me: rememberMe
          },
          {
            withCredentials: true
          }
        )
      ),
      tap(response => this.permissions.set(response.permisos))
    );
  }

  logout(): Observable<LogoutResponse> {
    return this.http.post<LogoutResponse>(
      '/api/auth/logout/',
      {},
      {
        withCredentials: true
      }
    ).pipe(
      tap(() => this.permissions.set(null))
    );
  }

  me(): Observable<MeResponse> {
    return this.http.get<MeResponse>(
        '/api/auth/me/',
      {
        withCredentials: true
      }
    ).pipe(
      tap(response => this.permissions.set(response.authenticated ? response.permisos : null))
    );
  }

  private csrf(): Observable<{ detail: string }> {
    return this.http.get<{ detail: string }>(
      '/api/auth/csrf/',
      {
        withCredentials: true
      }
    );
  }
}