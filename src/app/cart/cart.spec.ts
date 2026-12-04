import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.html',
  styleUrls: ['./cart.css']
})
export class CartComponent {
  cartItems: any[] = [
    { name: 'Vitamin C Serum', price: 499, qty: 1, img: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=200' },
    { name: 'Hydrating Moisturizer', price: 399, qty: 1, img: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=200' }
  ];

  get total() {
    return this.cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  }

  increase(item: any) { item.qty++; }
  decrease(item: any) { if (item.qty > 1) item.qty--; }
  remove(i: number) { this.cartItems.splice(i, 1); }

  checkout() {
    if (this.cartItems.length === 0) {
      alert('Cart empty aahe!');
      return;
    }
    alert('Order Placed! Total: ₹' + this.total + ' 🎉');
    this.cartItems = [];
  }
}