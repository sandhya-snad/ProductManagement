import {
  Component,
  OnInit,
  OnDestroy,
  OnChanges,
  SimpleChanges
} from '@angular/core';

import {
  CommonModule
} from '@angular/common';

import {
  Router
} from '@angular/router';

import {
  Subscription
} from 'rxjs';

import {
  Product
} from '../product';

import {
  ProductService
} from '../service/product.service';

import {
  AuthService
} from '../service/auth.service';


@Component({
  selector: 'app-product-list',

  standalone: true,

  imports: [
    CommonModule
  ],

  templateUrl: './product-list.html',

  styleUrl: './product-list.scss'
})
export class ProductList
  implements OnInit, OnChanges, OnDestroy {


  products: Product[] = [];

  showProducts = true;

  loading = false;

  errorMessage = '';

  private productSubscription?: Subscription;


  constructor(
    private productService: ProductService,

    private authService: AuthService,

    private router: Router
  ) {

    console.log(
      'ProductList constructor executed'
    );

  }


  ngOnInit(): void {

    console.log(
      'ProductList ngOnInit executed'
    );

    this.loadProducts();

  }


  ngOnChanges(
    changes: SimpleChanges
  ): void {

    console.log(
      'ProductList ngOnChanges executed',
      changes
    );

  }


  loadProducts(): void {

    console.log(
      'Loading products...'
    );


    this.loading = true;

    this.errorMessage = '';


    this.productSubscription =
      this.productService
        .getProducts()
        .subscribe({

          next: (
            data: Product[]
          ) => {

            console.log(
              'Products received:',
              data
            );


            this.products = data;

            this.loading = false;

          },


          error: (
            error: unknown
          ) => {

            console.error(
              'Product API error:',
              error
            );


            this.errorMessage =
              'Unable to load products. Please try again.';


            this.loading = false;

          }

        });

  }


  toggleProducts(): void {

    this.showProducts =
      !this.showProducts;

  }


  getPriceClass(
    price: number
  ): string {

    if (price >= 100) {

      return 'high-price';

    }


    if (price >= 50) {

      return 'medium-price';

    }


    return 'low-price';

  }


  addProduct(): void {

    this.router.navigate([
      '/add-product'
    ]);

  }


  logout(): void {

    console.log(
      'Logging out...'
    );


    this.authService.logout();


    this.router.navigate([
      '/login'
    ]);

  }


  ngOnDestroy(): void {

    console.log(
      'ProductList ngOnDestroy executed'
    );


    if (
      this.productSubscription
    ) {

      this.productSubscription.unsubscribe();

    }

  }

}