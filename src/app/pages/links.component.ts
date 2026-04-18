import { Component } from '@angular/core';

interface DevLink {
  label: string;
  href: string;
  hint: string;
}

@Component({
  selector: 'app-links',
  template: `
    <div class="mx-auto max-w-xl px-4 py-8">
      <h1 class="text-xl font-semibold text-slate-900">Links do projeto</h1>
      <p class="mt-2 text-sm text-slate-600">
        Com <code class="rounded bg-slate-100 px-1">ng serve</code> e o proxy, estes caminhos no mesmo host (ex. porta 4200)
        são encaminhados para a API em <code class="rounded bg-slate-100 px-1">localhost:8080</code>. O backend tem de estar a
        correr.
      </p>

      <ul class="mt-8 space-y-3">
        @for (item of links; track item.href) {
          <li>
            <a
              [href]="item.href"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex w-full items-center justify-between rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-indigo-700 shadow-sm hover:bg-slate-50"
            >
              <span>{{ item.label }}</span>
              <span class="text-xs font-normal text-slate-500">abre noutro separador</span>
            </a>
            <p class="mt-1 text-xs text-slate-500">{{ item.hint }}</p>
          </li>
        }
      </ul>

      <section class="mt-10 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
        <p class="font-medium">Consola H2</p>
        <p class="mt-2">
          JDBC URL típica:
          <code class="break-all rounded bg-white/80 px-1 py-0.5">jdbc:h2:mem:coupons</code>
        </p>
        <p class="mt-1">Utilizador <code class="rounded bg-white/80 px-1">sa</code>, palavra-passe em branco (como no
          <code class="rounded bg-white/80 px-1">application.properties</code>).</p>
      </section>
    </div>
  `
})
export class LinksComponent {
  readonly links: DevLink[] = [
    {
      label: 'Swagger UI',
      href: '/swagger-ui.html',
      hint: 'Documentação interativa e testes da API.'
    },
    {
      label: 'OpenAPI (JSON)',
      href: '/v3/api-docs',
      hint: 'Especificação OpenAPI 3 em JSON.'
    },
    {
      label: 'Consola H2',
      href: '/h2-console',
      hint: 'Base em memória; dados perdem-se ao reiniciar a aplicação.'
    }
  ];
}
