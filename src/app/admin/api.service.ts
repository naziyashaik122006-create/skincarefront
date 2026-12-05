import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ApiService {
    base = 'https://skincare-r887.onrender.com/api';
    constructor(private http: HttpClient) { }
    getProducts() { return this.http.get<any[]>(this.base + '/products'); }
    addProduct(p: any) { return this.http.post(this.base + '/products', p); }
    deleteProduct(id: any) { return this.http.delete(this.base + '/products/' + id); }
    getOrders() { return this.http.get<any[]>(this.base + '/orders'); }
    placeOrder(o: any) { return this.http.post(this.base + '/orders', o); }
    signup(u: any) { return this.http.post<any>(this.base + '/signup', u); }
    login(u: any) { return this.http.post<any>(this.base + '/login', u); }
    sendMessage(m: any) { return this.http.post(this.base + '/messages', m); }
}