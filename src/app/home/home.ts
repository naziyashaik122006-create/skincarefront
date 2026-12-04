import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../cart.service';
@Component({ selector: 'app-home', standalone: true, imports: [CommonModule], templateUrl: './home.html', styleUrls: ['./home.css'] })
export class HomeComponent {
    @Output() go = new EventEmitter<string>();
    selected: any = null;
    constructor(public cart: CartService) { }
    openProduct(name: string, price: number, img: string) {
        this.selected = { name, price, img };
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}