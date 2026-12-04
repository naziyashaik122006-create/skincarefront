import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_URL } from '../../configuration';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  constructor(private http: HttpClient) { }

  getProducts() {
    return this.http.get<any[]>(`${API_URL}/api/products`);
  }

  placeOrder(order: any) {
    return this.http.post(`${API_URL}/api/orders`, order);
  }

  getOrders() {
    return this.http.get<any[]>(`${API_URL}/api/orders`);
  }

  login(data: any) {
    return this.http.post(`${API_URL}/api/login`, data);
  }

  signup(data: any) {
    return this.http.post(`${API_URL}/api/signup`, data);
  }

  sendMessage(data: any) {
    return this.http.post(`${API_URL}/api/messages`, data);
  }

  sendQuiz(data: any) {
    return this.http.post(`${API_URL}/api/quiz`, data);
  }
}