import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  template: `
    <div class="mx-auto max-w-2xl px-4 py-10">
      <h1 class="text-2xl font-semibold tracking-tight text-slate-900">Cupon</h1>
      <p class="mt-3 text-slate-600">
        Front-end Angular para testar a API de cupons (criar e excluir). Com o backend a correr em
        <code class="rounded bg-slate-100 px-1.5 py-0.5 text-sm">localhost:8080</code>
        e <code class="rounded bg-slate-100 px-1.5 py-0.5 text-sm">ng serve</code>, o proxy redireciona os pedidos HTTP.
      </p>
      <ul class="mt-6 flex flex-wrap gap-3">
        <a
          routerLink="/cupons"
          class="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow hover:bg-indigo-500"
        >
          Ir para cupons
        </a>
        <a
          routerLink="/links"
          class="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50"
        >
          Links do projeto
        </a>
      </ul>
    </div>
  `
})
export class HomeComponent {}
