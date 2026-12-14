import { Component } from '@angular/core';


// Usuario sin ninguna sección asignada.
@Component({
  selector: 'app-sin-acceso',
  template: `
    <section class="no-access">
      <i class="pi pi-lock"></i>
      <h1>Sin secciones asignadas</h1>
      <p>Tu usuario todavía no tiene permisos en esta empresa. Pedile al administrador que te asigne un grupo o las secciones que necesitás.</p>
    </section>
  `,
  styles: `
    .no-access { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px;
      min-height: calc(100vh - 72px); padding: 32px 32px 48px 96px; color: #71717a; text-align: center; background: #f8fafc; }
    .no-access i { color: #a855f7; font-size: 2rem; }
    .no-access h1 { margin: 0; color: #18181b; font-size: 1.4rem; }
    .no-access p { max-width: 420px; margin: 0; }
    @media (max-width: 768px) { .no-access { padding: 20px 16px 96px; } }
  `
})
export class SinAcceso {}
