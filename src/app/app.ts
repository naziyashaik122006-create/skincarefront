import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HomeComponent } from './home/home';
import { ShopComponent } from './shop/shop';
import { AboutComponent } from './about/about';
import { ContactComponent } from './contact/contact';
import { SkinTestComponent } from './skin-test/skin-test';
import { CartComponent } from './cart/cart';
import { LoginComponent } from './login/login';
import { SignupComponent } from './signup/signup';
import { AdminComponent } from './admin/admin';
import { CartService } from './cart.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, HomeComponent, ShopComponent, AboutComponent, ContactComponent, SkinTestComponent, CartComponent, LoginComponent, SignupComponent, AdminComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  page: string = 'home';

  constructor(public cart: CartService) {
    // LINK TAKLA KI LAGECH ADMIN - KONTAHI ALERT NAHI
    if (window.location.pathname.includes('/admin')) {
      this.page = 'admin';
    }
  }

  showPage(p: string) {
    this.page = p;
    if (p === 'home') window.history.pushState({}, '', '/');
    else if (p === 'admin') window.history.pushState({}, '', '/admin/dashboard');
    else window.history.pushState({}, '', '/' + p);
    window.scrollTo(0, 0);
  }

  // FOOTER LA 3 VELA CLICK KEL KI PAN ADMIN
  private clickCount = 0;
  secretAdmin() {
    this.clickCount++;
    if (this.clickCount >= 3) {
      this.clickCount = 0;
      this.page = 'admin';
      window.history.pushState({}, '', '/admin/dashboard');
    }
    setTimeout(() => this.clickCount = 0, 2000);
  }

  get userName() {
    const u = localStorage.getItem('skinora_user');
    return u ? JSON.parse(u).name : null;
  }
  get isLoggedIn() {
    return !!localStorage.getItem('skinora_user');
  }
  logout() {
    localStorage.removeItem('skinora_user');
    this.page = 'home';
    window.history.pushState({}, '', '/');
  }
}