import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import { AccountService, Account } from '../../core/services/account.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, CurrencyPipe, FormsModule],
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
              <a routerLink="/dashboard" class="text-white font-medium">Dashboard</a>
              <a routerLink="/transactions" class="text-gray-400 hover:text-white transition-colors">Transactions</a>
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
        <div class="mb-8">
          <h1 class="font-display text-3xl font-bold text-white mb-2">
            Welcome back, {{ authService.currentUser()?.fullName || 'User' }}
          </h1>
          <p class="text-gray-400">Here's an overview of your accounts</p>
        </div>

        <div class="card p-6 mb-8">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-400 text-sm mb-1">Total Balance</p>
              <p class="font-display text-4xl font-bold text-white">{{ totalBalance() | currency:'CAD' }}</p>
            </div>
            <button 
              (click)="showCreateAccountModal = true"
              class="btn-primary flex items-center gap-2"
            >
              <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
              </svg>
              New Account
            </button>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          @if (isLoading()) {
            @for (i of [1, 2, 3]; track i) {
              <div class="card p-6 animate-pulse">
                <div class="h-4 bg-gray-700 rounded w-1/3 mb-4"></div>
                <div class="h-8 bg-gray-700 rounded w-2/3 mb-2"></div>
                <div class="h-3 bg-gray-700 rounded w-1/2"></div>
              </div>
            }
          } @else if (accounts().length === 0) {
            <div class="col-span-full text-center py-12">
              <div class="w-16 h-16 rounded-full bg-gray-800 mx-auto mb-4 flex items-center justify-center">
                <svg class="w-8 h-8 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
              <p class="text-gray-400 mb-4">No accounts yet</p>
              <button (click)="showCreateAccountModal = true" class="btn-primary">
                Create Your First Account
              </button>
            </div>
          } @else {
            @for (account of accounts(); track account.id) {
              <div class="card-hover p-6">
                <div class="flex items-start justify-between mb-4">
                  <div class="w-12 h-12 rounded-xl flex items-center justify-center"
                       [class]="account.accountType === 'CHEQUING' ? 'bg-blue-500/20' : 'bg-green-500/20'">
                    @if (account.accountType === 'CHEQUING') {
                      <svg class="w-6 h-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                      </svg>
                    } @else {
                      <svg class="w-6 h-6 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    }
                  </div>
                  <span class="text-xs font-mono text-gray-500">{{ account.accountNumber }}</span>
                </div>
                <p class="text-gray-400 text-sm capitalize mb-1">{{ account.accountType.toLowerCase() }}</p>
                <p class="font-display text-2xl font-bold text-white">{{ account.balance | currency:account.currency }}</p>
              </div>
            }
          }
        </div>
      </main>

      @if (showCreateAccountModal) {
        <div class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div class="card p-8 w-full max-w-md mx-4">
            <h2 class="font-display text-2xl font-bold text-white mb-6">Create New Account</h2>
            
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Account Type</label>
                <select 
                  [(ngModel)]="newAccountType"
                  class="input-field"
                >
                  <option value="CHEQUING">Chequing</option>
                  <option value="SAVINGS">Savings</option>
                </select>
              </div>

              <div class="flex gap-4 pt-4">
                <button 
                  (click)="showCreateAccountModal = false"
                  class="btn-secondary flex-1"
                >
                  Cancel
                </button>
                <button 
                  (click)="createAccount()"
                  class="btn-primary flex-1"
                  [disabled]="isCreating"
                >
                  @if (isCreating) {
                    Creating...
                  } @else {
                    Create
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
export class DashboardComponent implements OnInit {
  authService = inject(AuthService);
  private accountService = inject(AccountService);

  accounts = signal<Account[]>([]);
  isLoading = signal(true);
  showCreateAccountModal = false;
  newAccountType: 'CHEQUING' | 'SAVINGS' = 'CHEQUING';
  isCreating = false;

  totalBalance = () => this.accounts().reduce((sum, acc) => sum + acc.balance, 0);

  ngOnInit(): void {
    this.loadAccounts();
  }

  loadAccounts(): void {
    this.isLoading.set(true);
    this.accountService.getAccounts().subscribe({
      next: (accounts) => {
        this.accounts.set(accounts);
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
      }
    });
  }

  createAccount(): void {
    this.isCreating = true;
    this.accountService.createAccount({ accountType: this.newAccountType }).subscribe({
      next: (account) => {
        this.accounts.update(accounts => [...accounts, account]);
        this.showCreateAccountModal = false;
        this.isCreating = false;
      },
      error: () => {
        this.isCreating = false;
      }
    });
  }

  logout(): void {
    this.authService.logout();
  }
}
