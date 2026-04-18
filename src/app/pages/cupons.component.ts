import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { CouponService, type CouponResponse } from '../coupon.service';

@Component({
  selector: 'app-cupons',
  imports: [FormsModule],
  templateUrl: './cupons.component.html'
})
export class CuponsComponent {
  private readonly coupons = inject(CouponService);

  code = '';
  description = '';
  discountValue: number | null = 1;
  /** valor do input datetime-local (YYYY-MM-DDTHH:mm) */
  expirationLocal = '';
  published = false;

  deleteId = '';

  readonly loadingCreate = signal(false);
  readonly loadingDelete = signal(false);
  readonly lastCreated = signal<CouponResponse | null>(null);
  readonly message = signal<{ kind: 'ok' | 'err'; text: string } | null>(null);

  create(): void {
    this.message.set(null);
    this.lastCreated.set(null);

    if (!this.expirationLocal.trim()) {
      this.message.set({ kind: 'err', text: 'Informe a data de expiração.' });
      return;
    }
    const expirationDate = new Date(this.expirationLocal).toISOString();
    const dv = this.discountValue;
    if (dv == null || dv < 0.5) {
      this.message.set({ kind: 'err', text: 'O desconto deve ser no mínimo 0,5.' });
      return;
    }

    this.loadingCreate.set(true);
    this.coupons
      .create({
        code: this.code,
        description: this.description,
        discountValue: dv,
        expirationDate,
        published: this.published
      })
      .subscribe({
        next: (res) => {
          this.lastCreated.set(res);
          this.message.set({ kind: 'ok', text: 'Cupom criado com sucesso.' });
          this.loadingCreate.set(false);
        },
        error: (err: HttpErrorResponse) => {
          this.loadingCreate.set(false);
          this.message.set({ kind: 'err', text: this.formatError(err) });
        }
      });
  }

  deleteCoupon(): void {
    this.message.set(null);
    const id = this.deleteId.trim();
    if (!id) {
      this.message.set({ kind: 'err', text: 'Informe o UUID do cupom.' });
      return;
    }

    this.loadingDelete.set(true);
    this.coupons.delete(id).subscribe({
      next: () => {
        this.message.set({ kind: 'ok', text: 'Cupom excluído (soft delete).' });
        this.loadingDelete.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.loadingDelete.set(false);
        this.message.set({ kind: 'err', text: this.formatError(err) });
      }
    });
  }

  private formatError(err: HttpErrorResponse): string {
    const body = err.error;
    if (body && typeof body === 'object' && 'message' in body && typeof body.message === 'string') {
      return body.message;
    }
    if (err.status === 0) {
      return 'Não foi possível contactar o servidor. Confirme que a API está em http://localhost:8080 e que está a usar ng serve (proxy).';
    }
    return err.message || `Erro HTTP ${err.status}`;
  }
}
