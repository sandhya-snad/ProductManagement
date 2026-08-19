import { Routes } from '@angular/router';

import { authGuard } from './auth.guard';

import { Login } from './login/login';

import { Home } from './home/home';

import { ProductList } from './product-list/product-list';

import { ProductForm } from './product-form/product-form';

import { PageNotFound } from './page-not-found/page-not-found';


export const routes: Routes = [

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    component: Login
  },

  {
    path: 'home',
    component: Home,
    canActivate: [authGuard]
  },

  {
    path: 'products',
    component: ProductList,
    canActivate: [authGuard]
  },

  {
    path: 'add-product',
    component: ProductForm,
    canActivate: [authGuard]
  },

  {
    path: '**',
    component: PageNotFound
  }

];