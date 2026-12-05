import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from './api.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin.html',
  styleUrls: ['./admin.css']
})
export class AdminComponent implements OnInit {
  tab: string = 'dashboard';
  newName = ''; newPrice: number | null = null; newImg = ''; newCat = 'Face Care';

  products: any[] = [];
  orders: any[] = [];
  customers: any[] = [];
  messages: any[] = [];

  constructor(private api: ApiService) { }

  ngOnInit() {
    this.loadAll();
  }

  loadAll() {
    this.api.getProducts().subscribe((d: any) => this.products = d);
    this.api.getOrders().subscribe((d: any) => this.orders = d);
    this.customers = JSON.parse(localStorage.getItem('skinora_users') || '[]');
    this.messages = JSON.parse(localStorage.getItem('skinora_messages') || '[]');
  }

  get totalRevenue() { return this.orders.reduce((a: number, o: any) => a + (o.total || 0), 0); }

  goHome() {
    window.location.href = '/';
  }

  addProduct() {
    if (!this.newName || !this.newPrice) return;
    const imgUrl = this.newImg || 'https://via.placeholder.com/200';
    const p = { name: this.newName, price: this.newPrice, image: imgUrl, img: imgUrl, category: this.newCat, cat: this.newCat };
    this.api.addProduct(p).subscribe(() => {
      alert('Product Save Zala! 💖');
      this.newName = ''; this.newPrice = null; this.newImg = '';
      this.loadAll();
    });
  }

  deleteProduct(id: number) {
    if (!confirm('Delete karaycha ka?')) return;
    this.api.deleteProduct(id).subscribe(() => this.loadAll());
  }
}