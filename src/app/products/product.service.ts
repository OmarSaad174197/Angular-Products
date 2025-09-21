import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private mockProducts: Product[] = [
    { id: 1, name: 'Iphone 11 pro', price: 99.99, description: 'High quality item' },
    { id: 2, name: 'Iphone 12', price: 49.99, description: 'Affordable choice' },
    { id: 3, name: 'Iphone 13 pro max', price: 199.99, description: 'Premium product' }
  ];

  getProducts(): Observable<Product[]> {
    // Simulate API call with delay
    return of(this.mockProducts).pipe(delay(800));
  }
}
