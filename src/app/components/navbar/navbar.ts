import {
  Component,
  computed,
  inject,
  signal
} from '@angular/core';

import {
  Router,
  RouterLink,
  RouterLinkActive
} from '@angular/router';

import { firstValueFrom } from 'rxjs';
import { MenuItem } from 'primeng/api';
import { Menu } from 'primeng/menu';

import { Auth, SectionKey } from '../../services/auth';


interface NavItem extends MenuItem {
  seccion: SectionKey;
}


@Component({
  selector: 'app-navbar',
  imports: [
    RouterLink,
    RouterLinkActive,
    Menu
  ],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss'
})
export class Navbar {

  private readonly auth = inject(Auth);
  private readonly router = inject(Router);

  readonly collapsed = signal(true);
  readonly loggingOut = signal(false);
  readonly logoutError = signal('');

  private readonly allItems: NavItem[] = [
    { label: 'Mi portal', icon: 'pi pi-user', routerLink: '/portal', seccion: 'portal' },
    { label: 'Inicio', icon: 'pi pi-home', routerLink: '/home', seccion: 'inicio' },
    { label: 'Dashboard', icon: 'pi pi-chart-bar', routerLink: '/dashboard', seccion: 'dashboard' },
    { label: 'Omega Sandbox', icon: 'pi pi-sparkles', routerLink: '/sandbox', seccion: 'sandbox' },
    { label: 'Usuarios', icon: 'pi pi-users', routerLink: '/usuarios', seccion: 'usuarios' },
    // { label: 'Configuración', icon: 'pi pi-cog', routerLink: '/configuracion', seccion: 'configuracion' },
    { label: 'Empleados', icon: 'pi pi-id-card', routerLink: '/empleados', seccion: 'empleados' },
    { label: 'Sueldos', icon: 'pi pi-wallet', routerLink: '/sueldos', seccion: 'sueldos' },
    { label: 'Préstamos', icon: 'pi pi-money-bill', routerLink: '/prestamos', seccion: 'prestamos' },
    { label: 'Reintegro IVA', icon: 'pi pi-percentage', routerLink: '/reintegro-iva', seccion: 'reintegro_iva' },
    { label: 'Gastos', icon: 'pi pi-credit-card', routerLink: '/gastos', seccion: 'gastos' }
  ];

  // Solo las secciones que el usuario tiene asignadas (propias o por grupo).
  // El portal se muestra únicamente si el usuario está vinculado a un empleado.
  readonly items = computed<MenuItem[]>(() => {
    const permissions = this.auth.permissions();

    return this.allItems.filter(item =>
      permissions?.secciones.includes(item.seccion) &&
      (item.seccion !== 'portal' || !!permissions.empleado)
    );
  });

  readonly mobileMoreItems = computed<MenuItem[]>(() => [
    ...this.items().slice(4).map(item => ({
      ...item,
      command: () => {
        void this.router.navigateByUrl(String(item.routerLink));
        this.collapseNavbar();
      }
    })),
    { separator: true },
    {
      label: 'Salir',
      icon: 'pi pi-sign-out',
      styleClass: 'mobile-menu-logout',
      command: () => void this.logout()
    }
  ]);


  toggleNavbar(): void {
    this.collapsed.update(value => !value);
  }


  collapseNavbar(): void {
    this.collapsed.set(true);
  }


  async logout(): Promise<void> {
    if (this.loggingOut()) {
      return;
    }

    this.loggingOut.set(true);
    this.logoutError.set('');

    try {
      await firstValueFrom(
        this.auth.logout()
      );

      await this.router.navigateByUrl(
        '/login'
      );

    } catch {
      this.logoutError.set(
        'No se pudo cerrar la sesión.'
      );

    } finally {
      this.loggingOut.set(false);
    }
  }
}
