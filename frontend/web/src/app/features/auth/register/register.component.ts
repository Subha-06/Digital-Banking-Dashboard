import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="min-h-screen flex items-center justify-center px-4 py-12">
      <div class="w-full max-w-md">
        <div class="text-center mb-10">
          <div class="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-bank-accent/20 mb-4">
            <svg class="w-8 h-8 text-bank-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
            </svg>
          </div>
          <h1 class="font-display text-3xl font-bold text-gradient mb-2">Create Account</h1>
          <p class="text-gray-400">Start your digital banking journey</p>
        </div>

        <div class="card p-8">
          <form [formGroup]="registerForm" (ngSubmit)="onSubmit()">
            <div class="space-y-6">
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
                <input 
                  type="text" 
                  formControlName="fullName"
                  class="input-field"
                  placeholder="Enter your full name"
                >
                @if (registerForm.get('fullName')?.touched && registerForm.get('fullName')?.invalid) {
                  <p class="mt-1 text-sm text-red-400">Full name is required (2-100 characters)</p>
                }
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Email</label>
                <input 
                  type="email" 
                  formControlName="email"
                  class="input-field"
                  placeholder="Enter your email"
                >
                @if (registerForm.get('email')?.touched && registerForm.get('email')?.invalid) {
                  <p class="mt-1 text-sm text-red-400">Please enter a valid email</p>
                }
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Password</label>
                <input 
                  type="password" 
                  formControlName="password"
                  class="input-field"
                  placeholder="Create a password (min. 8 characters)"
                >
                @if (registerForm.get('password')?.touched && registerForm.get('password')?.invalid) {
                  <p class="mt-1 text-sm text-red-400">Password must be at least 8 characters</p>
                }
              </div>

              @if (errorMessage) {
                <div class="bg-red-500/10 border border-red-500/50 rounded-lg p-4">
                  <p class="text-red-400 text-sm">{{ errorMessage }}</p>
                </div>
              }

              @if (successMessage) {
                <div class="bg-green-500/10 border border-green-500/50 rounded-lg p-4">
                  <p class="text-green-400 text-sm">{{ successMessage }}</p>
                </div>
              }

              <button 
                type="submit" 
                class="btn-primary w-full"
                [disabled]="registerForm.invalid || isLoading"
              >
                @if (isLoading) {
                  <span class="flex items-center justify-center gap-2">
                    <svg class="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"></circle>
                      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                    </svg>
                    Creating account...
                  </span>
                } @else {
                  Create Account
                }
              </button>
            </div>
          </form>

          <p class="mt-6 text-center text-gray-400">
            Already have an account? 
            <a routerLink="/login" class="text-bank-accent hover:underline">Sign in</a>
          </p>
        </div>
      </div>
    </div>
  `
})
export class RegisterComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  registerForm: FormGroup = this.fb.group({
    fullName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]]
  });

  isLoading = false;
  errorMessage = '';
  successMessage = '';

  onSubmit(): void {
    if (this.registerForm.invalid) return;

    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.authService.register(this.registerForm.value).subscribe({
      next: () => {
        this.successMessage = 'Account created successfully! Redirecting to login...';
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 2000);
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage = error.error?.message || 'Registration failed. Please try again.';
      }
    });
  }
}
