import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface CouponCreateBody {
  code: string;
  description: string;
  discountValue: number;
  expirationDate: string;
  published?: boolean;
}

export type CouponStatus = 'ACTIVE' | 'INACTIVE' | 'DELETED';

export interface CouponResponse {
  id: string;
  code: string;
  description: string;
  discountValue: number;
  expirationDate: string;
  status: CouponStatus;
  published: boolean;
  redeemed: boolean;
}

@Injectable({ providedIn: 'root' })
export class CouponService {
  private readonly http = inject(HttpClient);

  /** POST /coupon — base vazia: em dev o proxy encaminha para o Spring na porta 8080. */
  private readonly base = '';

  create(body: CouponCreateBody): Observable<CouponResponse> {
    return this.http.post<CouponResponse>(`${this.base}/coupon`, body);
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.base}/coupon/${id}`);
  }
}
