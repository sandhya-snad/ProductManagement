import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Product } from '../product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  getProducts(): Observable<Product[]> {
    return of(this.fallbackProducts);
  }

  private readonly fallbackProducts: Product[] = [
    {
      id: 1,
      title: 'Fjallraven Backpack',
      price: 109.95,
      description: 'Your perfect pack for everyday use and walks in the forest.',
      category: "men's clothing",
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600',
      rating: { rate: 3.9, count: 120 }
    },
    {
      id: 2,
      title: 'Mens Casual Premium Slim Fit T-Shirts',
      price: 22.3,
      description: 'Slim-fitting style with a contrast raglan long sleeve.',
      category: "men's clothing",
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600',
      rating: { rate: 4.1, count: 259 }
    },
    {
      id: 3,
      title: 'Mens Cotton Jacket',
      price: 55.99,
      description: 'Great outerwear jackets for spring, autumn, and winter.',
      category: "men's clothing",
      image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600',
      rating: { rate: 4.7, count: 500 }
    },
    {
      id: 4,
      title: 'Solid Gold Petite Micropave',
      price: 168,
      description: 'A delicate gold ring with a petite micropave finish.',
      category: 'jewelery',
      image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600',
      rating: { rate: 3.9, count: 70 }
    },
    {
      id: 5,
      title: 'WD 2TB Portable External Hard Drive',
      price: 64,
      description: 'USB 3.0 portable storage with fast data transfer.',
      category: 'electronics',
      image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=600',
      rating: { rate: 3.3, count: 203 }
    }
  ];
}