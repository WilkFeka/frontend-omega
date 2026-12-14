import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import {
  CanActivateFn,
  Router
} from '@angular/router';

import {
  catchError,
  map,
  of
} from 'rxjs';

import { Auth, SectionKey } from '../services/auth';


export const authGuard: CanActivateFn = route => {

  // La sesión vive en una cookie del navegador. Durante el renderizado del
  // servidor no intentamos consultarla porque una URL relativa (`/api/...`)
  // puede dejar bloqueada la navegación inicial del dev server.
  if (!isPlatformBrowser(inject(PLATFORM_ID))) {
    return true;
  }

  const auth = inject(Auth);
  const router = inject(Router);

  return auth.me().pipe(

    map(response => {

      if (!response.authenticated) {
        return router.createUrlTree(['/login']);
      }

      // Cada ruta indica la sección que necesita (data.seccion).
      const section = route.data?.['seccion'] as SectionKey | undefined;

      if (!section || auth.can(section)) {
        return true;
      }

      return router.parseUrl(auth.defaultRoute());

    }),

    catchError(() => {
      return of(
        router.createUrlTree(['/login'])
      );
    })

  );
};


export const guestGuard: CanActivateFn = () => {

  if (!isPlatformBrowser(inject(PLATFORM_ID))) {
    return true;
  }

  const auth = inject(Auth);
  const router = inject(Router);

  return auth.me().pipe(

    map(response => {

      if (response.authenticated) {
        return router.parseUrl(auth.defaultRoute());
      }

      return true;

    }),

    catchError(() => {

      // El backend devuelve 401 cuando no hay sesión.
      // En ese caso puede entrar normalmente al login.
      return of(true);

    })

  );
};
