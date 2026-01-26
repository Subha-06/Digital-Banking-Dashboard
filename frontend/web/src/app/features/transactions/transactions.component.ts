import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import { AccountService, Account } from '../../core/services/account.service';
import { TransactionService, Transaction, Page } from '../../core/services/transaction.service';

@Component({
  selector: 'app-transactions',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, CurrencyPipe, DatePipe],
  template: `
    <div class="min-h-screen">
      <header class="glass border-b border-white/10">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between items-center h-16">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl bg-bank-accent/20 flex items-center justify-center">
                <svg class="w-6 h-6 text-bank-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span class="font-display text-xl font-semibold text-gradient">Digital Bank</span>
            </div>

            <nav class="flex items-center gap-6">
              <a routerLink="/dashboard" class="text-gray-400 hover:text-white transition-colors">Dashboard</a>
              <a routerLink="/transactions" class="text-white font-medium">Transactions</a>
              <button 
                (click)="logout()"
                class="text-gray-400 hover:text-red-400 transition-colors flex items-center gap-2"
              >
                <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                Logout
              </button>
            </nav>
          </div>
        </div>
      </header>

      <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="flex justify-between items-center mb-8">
          <div>
            <h1 class="font-display text-3xl font-bold text-white mb-2">Transactions</h1>
            <p class="text-gray-400">View and manage your transaction history</p>
          </div>
          <button 
            (click)="showTransferModal = true"
            class="btn-primary flex items-center gap-2"
            [disabled]="accounts().length < 2"
          >
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
            </svg>
            Transfer
          </button>
        </div>

        <div class="card p-4 mb-6">
          <div class="flex items-center gap-4">
            <label class="text-gray-400 text-sm">Filter by account:</label>
            <select 
              [(ngModel)]="selectedAccountId"
              (ngModelChange)="loadTransactions()"
              class="input-field w-auto"
            >
              <option value="">All accounts</option>
              @for (account of accounts(); track account.id) {
                <option [value]="account.id">
                  {{ account.accountType }} - {{ account.accountNumber }}
                </option>
              }
            </select>
          </div>
        </div>

        <div class="card overflow-hidden">
          <table class="w-full">
            <thead>
              <tr class="border-b border-gray-700">
                <th class="text-left text-gray-400 text-sm font-medium p-4">Date</th>
                <th class="text-left text-gray-400 text-sm font-medium p-4">Category</th>
                <th class="text-left text-gray-400 text-sm font-medium p-4">Memo</th>
                <th class="text-right text-gray-400 text-sm font-medium p-4">Amount</th>
                <th class="text-right text-gray-400 text-sm font-medium p-4">Balance</th>
              </tr>
            </thead>
            <tbody>
              @if (isLoading()) {
                @for (i of [1, 2, 3, 4, 5]; track i) {
                  <tr class="border-b border-gray-800 animate-pulse">
                    <td class="p-4"><div class="h-4 bg-gray-700 rounded w-24"></div></td>
                    <td class="p-4"><div class="h-4 bg-gray-700 rounded w-20"></div></td>
                    <td class="p-4"><div class="h-4 bg-gray-700 rounded w-32"></div></td>
                    <td class="p-4"><div class="h-4 bg-gray-700 rounded w-20 ml-auto"></div></td>
                    <td class="p-4"><div class="h-4 bg-gray-700 rounded w-24 ml-auto"></div></td>
                  </tr>
                }
              } @else if (transactions().length === 0) {
                <tr>
                  <td colspan="5" class="text-center py-12 text-gray-500">
                    No transactions found
                  </td>
                </tr>
              } @else {
                @for (tx of transactions(); track tx.id) {
                  <tr class="border-b border-gray-800 hover:bg-white/5 transition-colors">
                    <td class="p-4 text-gray-300">{{ tx.createdAt | date:'MMM d, yyyy h:mm a' }}</td>
                    <td class="p-4">
                      <span class="px-2 py-1 rounded-full text-xs font-medium"
                            [class]="getCategoryClass(tx.category)">
                        {{ tx.category }}
                      </span>
                    </td>
                    <td class="p-4 text-gray-400">{{ tx.memo || '-' }}</td>
                    <td class="p-4 text-right font-mono"
                        [class]="tx.direction === 'CREDIT' ? 'text-green-400' : 'text-red-400'">
                      {{ tx.direction === 'CREDIT' ? '+' : '-' }}{{ tx.amount | currency:'CAD' }}
                    </td>
                    <td class="p-4 text-right font-mono text-gray-300">
                      {{ tx.balanceAfter | currency:'CAD' }}
                    </td>
                  </tr>
                }
              }
            </tbody>
          </table>
        </div>
      </main>

      @if (showTransferModal) {
        <div class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div class="card p-8 w-full max-w-md mx-4">
            <h2 class="font-display text-2xl font-bold text-white mb-6">Transfer Funds</h2>
            
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">From Account</label>
                <select [(ngModel)]="transferFromAccount" class="input-field">
                  <option value="">Select account</option>
                  @for (account of accounts(); track account.id) {
                    <option [value]="account.id">
                      {{ account.accountType }} ({{ account.balance | currency:'CAD' }})
                    </option>
                  }
                </select>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">To Account</label>
                <select [(ngModel)]="transferToAccount" class="input-field">
                  <option value="">Select account</option>
                  @for (account of accounts(); track account.id) {
                    @if (account.id !== transferFromAccount) {
                      <option [value]="account.id">
                        {{ account.accountType }} ({{ account.balance | currency:'CAD' }})
                      </option>
                    }
                  }
                </select>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Amount</label>
                <input 
                  type="number" 
                  [(ngModel)]="transferAmount"
                  class="input-field"
                  placeholder="0.00"
                  min="0.01"
                  step="0.01"
                >
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Memo (optional)</label>
                <input 
                  type="text" 
                  [(ngModel)]="transferMemo"
                  class="input-field"
                  placeholder="Add a note"
                >
              </div>

              <div class="flex gap-4 pt-4">
                <button 
                  (click)="showTransferModal = false"
                  class="btn-secondary flex-1"
                >
                  Cancel
                </button>
                <button 
                  (click)="submitTransfer()"
                  class="btn-primary flex-1"
                  [disabled]="isTransferring || !transferFromAccount || !transferToAccount || !transferAmount"
                >
                  @if (isTransferring) {
                    Processing...
                  } @else {
                    Transfer
                  }
                </button>
              </div>
            </div>
          </div>
        </div>
      }
    </div>
  `
})
export class TransactionsComponent implements OnInit {
  private authService = inject(AuthService);
  private accountService = inject(AccountService);
  private transactionService = inject(TransactionService);

  accounts = signal<Account[]>([]);
  transactions = signal<Transaction[]>([]);
  isLoading = signal(true);
  
  selectedAccountId = '';
  
  showTransferModal = false;
  transferFromAccount = '';
  transferToAccount = '';
  transferAmount: number | null = null;
  transferMemo = '';
  isTransferring = false;

  ngOnInit(): void {
    this.loadAccounts();
  }

  loadAccounts(): void {
    this.accountService.getAccounts().subscribe({
      next: (accounts) => {
        this.accounts.set(accounts);
        if (accounts.length > 0) {
          this.selectedAccountId = accounts[0].id;
          this.loadTransactions();
        } else {
          this.isLoading.set(false);
        }
      }
    });
  }

  loadTransactions(): void {
    if (!this.selectedAccountId) {
      this.transactions.set([]);
      this.isLoading.set(false);
      return;
    }

    this.isLoading.set(true);
    this.transactionService.getTransactions(this.selectedAccountId).subscribe({
      next: (page) => {
        this.transactions.set(page.content);
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
      }
    });
  }

  submitTransfer(): void {
    if (!this.transferFromAccount || !this.transferToAccount || !this.transferAmount) return;

    this.isTransferring = true;
    this.transactionService.createTransfer({
      fromAccountId: this.transferFromAccount,
      toAccountId: this.transferToAccount,
      amount: this.transferAmount,
      memo: this.transferMemo || undefined
    }).subscribe({
      next: () => {
        this.showTransferModal = false;
        this.resetTransferForm();
        this.loadTransactions();
        this.loadAccounts();
      },
      error: () => {
        this.isTransferring = false;
      }
    });
  }

  resetTransferForm(): void {
    this.transferFromAccount = '';
    this.transferToAccount = '';
    this.transferAmount = null;
    this.transferMemo = '';
    this.isTransferring = false;
  }

  getCategoryClass(category: string): string {
    const classes: Record<string, string> = {
      'TRANSFER': 'bg-blue-500/20 text-blue-400',
      'DEPOSIT': 'bg-green-500/20 text-green-400',
      'WITHDRAWAL': 'bg-red-500/20 text-red-400',
      'PAYMENT': 'bg-purple-500/20 text-purple-400',
      'FEE': 'bg-orange-500/20 text-orange-400',
      'INTEREST': 'bg-teal-500/20 text-teal-400'
    };
    return classes[category] || 'bg-gray-500/20 text-gray-400';
  }

  logout(): void {
    this.authService.logout();
  }
}
