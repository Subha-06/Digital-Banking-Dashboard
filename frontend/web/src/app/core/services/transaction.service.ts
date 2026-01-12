import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface Transaction {
  id: string;
  accountId: string;
  direction: 'DEBIT' | 'CREDIT';
  amount: number;
  category: string;
  memo: string;
  correlationId: string;
  balanceAfter: number;
  createdAt: string;
}

export interface TransferRequest {
  fromAccountId: string;
  toAccountId: string;
  amount: number;
  memo?: string;
}

export interface TransferResponse {
  correlationId: string;
  fromAccountId: string;
  toAccountId: string;
  amount: number;
  memo: string;
  status: string;
  createdAt: string;
}

export interface Page<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}

@Injectable({
  providedIn: 'root'
})
export class TransactionService {
  private readonly apiUrl = environment.transactionServiceUrl;

  constructor(private http: HttpClient) {}

  getTransactions(accountId: string, page = 0, size = 20): Observable<Page<Transaction>> {
    const params = new HttpParams()
      .set('accountId', accountId)
      .set('page', page.toString())
      .set('size', size.toString());

    return this.http.get<Page<Transaction>>(`${this.apiUrl}/transactions`, { params });
  }

  createTransfer(request: TransferRequest): Observable<TransferResponse> {
    return this.http.post<TransferResponse>(`${this.apiUrl}/transfers`, request);
  }
}
