import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.html',
  styleUrls: ['./cart.css']
})
export class CartComponent {

  constructor(public cart: CartService) { }

  get cartItems() { return this.cart.items; }
  get total() { return this.cart.total; }

  increase(item: any) { this.cart.increase(item); }
  decrease(item: any) { this.cart.decrease(item); }
  remove(i: number) { this.cart.remove(i); }

  checkout() {
    if (this.cartItems.length === 0) {
      alert('Cart is empty😢');
      return;
    }

    const orderData = {
      userName: localStorage.getItem('userName') || 'Guest',
      userEmail: localStorage.getItem('userEmail') || 'guest@gmail.com',
      items: this.cartItems,
      total: this.total,
      address: 'Bhiwandi',
      phone: '9876543210'
    };

    fetch('https://skincare-r887.onrender.com/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData)
    })
      .then(res => res.json())
      .then(data => {
        if (data.ok) {
          alert('Order Placed! ₹' + this.total + ' 🎉');
          this.cart.clear();
        } else {
          alert('Order fail zala, parat try kar!');
        }
      })
      .catch(err => {
        console.log(err);
        alert('Backend chalu ahe ka check kar! Backend madhe node server.js kar.');
      });
  }
}