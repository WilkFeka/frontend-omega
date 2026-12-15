import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Home } from './pages/home/home';
import { Usuarios } from './pages/usuarios/usuarios';
import { Empleados } from './pages/empleados/empleados';
import { Sueldos } from './pages/sueldos/sueldos';
import { Dashboard } from './pages/dashboard/dashboard';
import { Sandbox } from './pages/sandbox/sandbox';
import { DetalleSueldo } from './pages/sueldos/detalle-sueldo/detalle-sueldo';
import { Prestamos } from './pages/prestamos/prestamos';
import { ReintegroIva } from './pages/reintegro-iva/reintegro-iva';
import { DetalleReintegroIva } from './pages/reintegro-iva/detalle-reintegro-iva/detalle-reintegro-iva';
import { Gastos } from './pages/gastos/gastos';
import { Portal } from './pages/portal/portal';
import { SinAcceso } from './pages/sin-acceso/sin-acceso';
import { authGuard } from './guards/auth-guard';
import { guestGuard } from './guards/auth-guard';

export const routes: Routes = [
  {path: 'home', component: Home, canActivate: [authGuard], data: { seccion: 'inicio' } },
  { path: 'dashboard', component: Dashboard, canActivate: [authGuard], data: { seccion: 'dashboard' } },
  { path: 'sandbox', component: Sandbox, canActivate: [authGuard], data: { seccion: 'sandbox' } },
  { path: 'login', component: Login, canActivate: [guestGuard] },
  { path: 'usuarios', component: Usuarios, canActivate: [authGuard], data: { seccion: 'usuarios' } },
  { path: 'empleados', component: Empleados, canActivate: [authGuard], data: { seccion: 'empleados' } },
  { path: 'sueldos', component: Sueldos, canActivate: [authGuard], data: { seccion: 'sueldos' } },
  { path: 'prestamos', component: Prestamos, canActivate: [authGuard], data: { seccion: 'prestamos' } },
  { path: 'reintegro-iva', component: ReintegroIva, canActivate: [authGuard], data: { seccion: 'reintegro_iva' } },
  { path: 'reintegro-iva/:beneficiaryId', component: DetalleReintegroIva, canActivate: [authGuard], data: { seccion: 'reintegro_iva' } },
  { path: 'gastos', component: Gastos, canActivate: [authGuard], data: { seccion: 'gastos' } },
  {
    path: 'sueldos/:employeeId',
    component: DetalleSueldo,
    canActivate: [authGuard],
    data: { seccion: 'sueldos' },
    canDeactivate: [(component: DetalleSueldo) => component.canDeactivate()]
  },


  { path: 'portal', component: Portal, canActivate: [authGuard], data: { seccion: 'portal' } },
  { path: 'sin-acceso', component: SinAcceso, canActivate: [authGuard] },

  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: '**', redirectTo: 'home' },
];
