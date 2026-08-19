import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Product } from '../product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private apiUrl = 'https://fakestoreapi.com/products';
  private localStorageKey = 'addedProducts';

  constructor(
    private http: HttpClient
  ) {}

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiUrl).pipe(
      map((apiProducts: Product[]) => {
        const savedProducts = this.getSavedProducts();
        console.log('API Products:', apiProducts);
        console.log('Local Products:', savedProducts);
        return [
          ...savedProducts,
          ...apiProducts
        ];
      })
    );
  }

  addProduct(product: Product): Observable<Product> {
    return this.http.post<Product>(
      this.apiUrl,
      product
    ).pipe(

      map((response: Product) => {
        console.log(
          'Product created by API:',
          response
        );
        const newProduct: Product = {
          ...product,
          id: response.id
        };
        const savedProducts =
          this.getSavedProducts();

        savedProducts.unshift(newProduct);

        localStorage.setItem(
          this.localStorageKey,
          JSON.stringify(savedProducts)
        );

        return newProduct;
      })
    );
  }

  private getSavedProducts(): Product[] {
    const data = localStorage.getItem(
      this.localStorageKey
    );

    if (!data) {
      return [];
    }
    try {
      return JSON.parse(data) as Product[];
    } catch {
      return [];
    }
  }

  clearSavedProducts(): void {

    localStorage.removeItem(
      this.localStorageKey
    );
  }
}