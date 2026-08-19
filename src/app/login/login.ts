import { Component } from '@angular/core';

import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { Router } from '@angular/router';

import {
  AuthService,
  LoginResponse
} from '../service/auth.service';

@Component({
  selector: 'app-login',

  standalone: true,

  imports: [
    ReactiveFormsModule
  ],

  templateUrl: './login.html',

  styleUrl: './login.scss'
})
export class Login {

  loading = false;
  errorMessage = '';
  loginForm = new FormGroup({
    username: new FormControl(
      '',
      [
        Validators.required
      ]
    ),
    password: new FormControl(
      '',
      [
        Validators.required,
        Validators.minLength(4)
      ]
    )
  });

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  login(): void {
    console.log('Login button clicked');
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    const username =
      this.loginForm.value.username ?? '';
    const password =
      this.loginForm.value.password ?? '';
    console.log('Username:', username);
    console.log('Calling login API...');
    this.authService
      .login(username, password)
      .subscribe({
        next: (response: LoginResponse) => {
          console.log(
            'Login successful:',
            response
          );

          if (response && response.token) {
            this.authService.saveToken(
              response.token
            );

            console.log(
              'Token saved to localStorage'
            );

            this.loading = false;
            this.router.navigate([
              '/products'
            ]);

          } else {

            this.loading = false;
            this.errorMessage =
              'Login successful but no token was returned.';
          }
        },

        error: (error: unknown) => {
          console.error(
            'Login API error:',
            error
          );

          this.loading = false;
          this.errorMessage =
            'Invalid username or password. Please try again.';

        }
      });
  }
}