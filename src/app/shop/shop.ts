import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../cart.service';

@Component({
  selector: 'app-shop',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './shop.html',
  styleUrls: ['./shop.css']
})
export class ShopComponent {
  filter: string = 'All';
  selected: any = null;

  // ===== CART SERVICE - NAVIN ADD KELE =====
  constructor(public cart: CartService) {}

  // ===== TUZHE 6 REAL PRODUCT IMAGES =====
  products = [
    { name: 'Hydra Face Wash', price: 199, category: 'Face Wash', img: 'https://houseofbeautyindia.com/cdn/shop/files/HobHydraBrightFaceWash30ML_1.jpg?v=1760083492&width=1080' },
    { name: 'Vitamin C Serum', price: 499, category: 'Serum', img: 'https://www.thenaturalwash.com/cdn/shop/files/vitamin_c_serum_1.jpg?v=1769665589' },
    { name: 'Dew Moisturizer', price: 299, category: 'Moisturizer', img: 'https://www.dotandkey.com/cdn/shop/files/1_copy_3_large.jpg?v=1765285317' },
    { name: 'Rose Glow Toner', price: 249, category: 'Toner', img: 'https://aulilifestyle.com/cdn/shop/files/1stimage_47b73c60-5f92-4071-80e0-7ffda18b23fc.jpg?v=1776432654&width=1500' },
    { name: 'Night Repair Cream', price: 599, category: 'Cream', img: 'https://sheshaayurveda.com/cdn/shop/files/Shesha_Ayurveda_rakta_chandan_cream_for_skin_brightening_and_pigmentation_care_1.png?v=1778162635&width=1445' },
    { name: 'Sunscreen SPF 50', price: 349, category: 'Sunscreen', img: 'https://www.drsheths.com/cdn/shop/files/1_f62072e6-9fda-488b-875f-cec0ad14e38d.jpg?v=1745474968' },
  ];

  // ===== OPEN PRODUCT - 1 ARGUMENT PAN CHALEL, 3 PAN CHALEL =====
  // Juna: openProduct('Hydra Face Wash', 199, '...') -> chalel
  // Navin: openProduct(p) -> chalel
  openProduct(nameOrProduct: any, price?: number, img?: string) {
    if (typeof nameOrProduct === 'object') {
      this.selected = nameOrProduct;
    } else {
      this.selected = { name: nameOrProduct, price: price, img: img };
    }
  }

  // ===== FILTER SATHI (jar *ngFor vapraycha asel tar) =====
  get filteredProducts() {
    if (this.filter === 'All') return this.products;
    return this.products.filter(p => p.category === this.filter);
  }
}