import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class CartService {
  items: any[] = [];

  add(product: any) {
    // Juna Home code jar fakt number pathvat asel tar pan chalel
    let p: any = product;
    if (typeof product === 'number') {
      p = { name: 'Product', price: product, img: '' };
    }
    // img / image donhi chaltil, price la Number kela mhanun NaN yenar nahi
    p = {
      name: p.name,
      price: Number(p.price),
      img: p.img || p.image || '',
    };

    const found = this.items.find(i => i.name === p.name);
    if (found) {
      found.qty++;
    } else {
      this.items.push({ ...p, qty: 1 });
    }
  }

  increase(item: any) { item.qty++; }
  decrease(item: any) {
    item.qty--;
    if (item.qty <= 0) {
      this.removeItem(item);
    }
  }
  removeItem(item: any) {
    this.items = this.items.filter(i => i !== item);
  }
  remove(index: number) {
    this.items.splice(index, 1);
  }
  get total() {
    return this.items.reduce((sum, i) => sum + (Number(i.price) * i.qty), 0);
  }
  clear() { this.items = []; }
}