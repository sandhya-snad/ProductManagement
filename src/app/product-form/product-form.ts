import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {FormControl,FormGroup,ReactiveFormsModule,Validators} from '@angular/forms';

import { Router } from '@angular/router';
import {ProductService} from '../service/product.service';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],

  templateUrl: './product-form.html',
  styleUrl: './product-form.scss'

})
export class ProductForm {
  submitting = false;
  successMessage = '';
  errorMessage = '';
  productForm = new FormGroup({

    title: new FormControl(
      '',
      [
        Validators.required,
        Validators.minLength(3)
      ]
    ),

    price: new FormControl(
      null,
      [
        Validators.required,
        Validators.min(0.01)
      ]
    ),

    description: new FormControl(
      '',
      [
        Validators.required,
        Validators.minLength(10)
      ]
    ),

    category: new FormControl(
      '',
      [
        Validators.required
      ]
    ),
    image: new FormControl(
      '',
      [
        Validators.required
      ]
    )
  });

  constructor(
    private productService: ProductService,
    private router: Router
  ) {}

  submitProduct(): void {
    console.log(
      'Add Product button clicked'
    );

    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;

    }

    this.submitting = true;
    this.successMessage = '';
    this.errorMessage = '';

    const payload = {

      title:
        this.productForm.value.title ?? '',

      price:
        Number(this.productForm.value.price),

      description:
        this.productForm.value.description ?? '',

      category:
        this.productForm.value.category ?? '',

      image:
        this.productForm.value.image ?? ''

    };

    console.log(
      'Product payload:',
      payload
    );

    this.productService
      .addProduct(payload as any)
      .subscribe({
        next: (response) => {
          console.log(
            'Product created successfully:',
            response
          );

          this.submitting = false;
          this.successMessage =
            'Product added successfully!';

          this.productForm.reset();

          setTimeout(() => {
            this.router.navigate([
              '/products'
            ]);
          }, 1500);
        },
        error: (error: unknown) => {
          console.error(
            'Product creation failed:',
            error
          );
          this.submitting = false;
          this.errorMessage =
            'Unable to add product. Please try again.';
        }
      });
  }

  get title() {
    return this.productForm.get('title');
  }

  get price() {
    return this.productForm.get('price');
  }

  get description() {
    return this.productForm.get('description');
  }

  get category() {
    return this.productForm.get('category');
  }

  get image() {
    return this.productForm.get('image');
  }

  cancel(): void {
    this.router.navigate([
      '/products'
    ]);
  }
}