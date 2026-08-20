import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ProductService } from '../service/product.service';
import { AuthService } from '../service/auth.service';
import { Product } from '../product';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss'
})
export class ProductList implements OnInit, OnDestroy {

  products: Product[] = [];
  showProducts = true;
  loading = false;
  errorMessage = '';

  constructor(
    private productService: ProductService,
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  ngOnChanges(): void {
    console.log('ngOnChanges executed');
  }

  loadProducts(): void {
    this.loading = true;
    this.errorMessage = '';

    this.productService.getProducts().subscribe({
      next: (data: Product[]) => {
        this.products = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading products:', error);
        this.loading = false;
        this.errorMessage = 'Unable to load products. Please try again.';
      }
    });
  }

  addProduct(): void {
    this.router.navigate(['/add-product']);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  toggleProducts(): void {
    this.showProducts = !this.showProducts;
  }

  ngOnDestroy(): void {
    console.log('ngOnDestroy executed');
  }
}