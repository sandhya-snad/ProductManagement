import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface LoginResponse {
  token: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private loginUrl =
    'https://fakestoreapi.com/auth/login';


  constructor(
    private http: HttpClient
  ) {}

  login(
    username: string,
    password: string
  ): Observable<LoginResponse> {

    return this.http.post<LoginResponse>(
      this.loginUrl,
      {
        username: username,
        password: password
      }
    );

  }

  saveToken(
    token: string
  ): void {

    localStorage.setItem(
      'token',
      token
    );

    console.log(
      'Token saved to localStorage'
    );

  }

  getToken(): string | null {

    return localStorage.getItem(
      'token'
    );

  }

  isLoggedIn(): boolean {

    const token =
      this.getToken();

    return token !== null &&
           token !== '';

  }

  logout(): void {

    localStorage.removeItem(
      'token'
    );

    console.log(
      'Token removed from localStorage'
    );

  }

}