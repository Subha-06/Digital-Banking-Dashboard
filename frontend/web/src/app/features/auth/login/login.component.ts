import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="min-h-screen flex items-center justify-center px-4">
      <div class="w-full max-w-md">
        <div class="text-center mb-10">
          <div class="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-bank-accent/20 mb-4">
            <svg class="w-8 h-8 text-bank-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h1 class="font-display text-3xl font-bold text-gradient mb-2">Welcome Back</h1>
          <p class="text-gray-400">Sign in to access your accounts</p>
        </div>

        <div class="card p-8">
          <form [formGroup]="loginForm" (ngSubmit)="onSubmit()">
            <div class="space-y-6">
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Email</label>
                <input 
                  type="email" 
                  formControlName="email"
                  class="input-field"
                  placeholder="Enter your email"
                >
                @if (loginForm.get('email')?.touched && loginForm.get('email')?.invalid) {
                  <p class="mt-1 text-sm text-red-400">Please enter a valid email</p>
                }
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Password</label>
                <input 
                  type="password" 
                  formControlName="password"
                  class="input-field"
                  placeholder="Enter your password"
                >
                @if (loginForm.get('password')?.touched && loginForm.get('password')?.invalid) {
                  <p class="mt-1 text-sm text-red-400">Password is required</p>
                }
              </div>

              @if (errorMessage) {
                <div class="bg-red-500/10 border border-red-500/50 rounded-lg p-4">
                  <p class="text-red-400 text-sm">{{ errorMessage }}</p>
                </div>
              }

              <button 
                type="submit" 
                class="btn-primary w-full"
                [disabled]="loginForm.invalid || isLoading"
              >
                @if (isLoading) {
                  <span class="flex items-center justify-center gap-2">
                    <svg class="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"></circle>
                      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                    </svg>
                    Signing in...
                  </span>
                } @else {
                  Sign In
                }
              </button>
            </div>
          </form>

          <p class="mt-6 text-center text-gray-400">
            Don't have an account? 
            <a routerLink="/register" class="text-bank-accent hover:underline">Create one</a>
          </p>
        </div>
      </div>
    </div>
  `
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  loginForm: FormGroup = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]]
  });

  isLoading = false;
  errorMessage = '';

  onSubmit(): void {
    if (this.loginForm.invalid) return;

    this.isLoading = true;
    this.errorMessage = '';

    this.authService.login(this.loginForm.value).subscribe({
      next: () => {
        this.authService.getCurrentUser().subscribe({
          next: () => {
            this.router.navigate(['/dashboard']);
          }
        });
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage = error.error?.message || 'Login failed. Please try again.';
      }
    });
  }
}
