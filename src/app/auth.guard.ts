import { inject } from '@angular/core';

import {
  CanActivateFn,
  Router
} from '@angular/router';

import {
  AuthService
} from './service/auth.service';


export const authGuard: CanActivateFn = () => {

  const authService =
    inject(AuthService);

  const router =
    inject(Router);


  console.log(
    'Auth Guard executed'
  );


  if (
    authService.isLoggedIn()
  ) {

    console.log(
      'User is authenticated'
    );

    return true;

  }


  console.log(
    'User is not authenticated'
  );


  return router.createUrlTree([
    '/login'
  ]);

};