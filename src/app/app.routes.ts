import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { ShopComponent } from './shop/shop';
import { AboutComponent } from './about/about';
import { ContactComponent } from './contact/contact';
import { CartComponent } from './cart/cart';
import { LoginComponent } from './login/login';
import { SignupComponent } from './signup/signup';
import { SkinTestComponent } from './skin-test/skin-test';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'home', component: HomeComponent },
    { path: 'shop', component: ShopComponent },
    { path: 'about', component: AboutComponent },
    { path: 'contact', component: ContactComponent },
    { path: 'cart', component: CartComponent },
    { path: 'login', component: LoginComponent },
    { path: 'signup', component: SignupComponent },
    { path: 'skin-test', component: SkinTestComponent },
    { path: '**', redirectTo: '' }
];