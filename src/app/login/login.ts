import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  email = '';
  password = '';

  constructor(private router: Router) { }

  login() {
    // Backend la check kar
    fetch('https://skincare-r887.onrender.com', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: this.email, password: this.password })
    })
      .then(res => res.json())
      .then(data => {
        if (data.ok) {
          localStorage.setItem('skinora_login', this.email);
          localStorage.setItem('userName', data.user.name);
          localStorage.setItem('userEmail', data.user.email);
          alert('Login Successful! Welcome to SKINORA 💖');
          this.router.navigate(['/']);
        } else {
          alert(data.msg || 'User not found! Please Signup first.');
        }
      })
      .catch(err => {
        console.log(err);
        alert('Backend chalu ahe ka check kar! node server.js');
      });
  }

  goSignup() {
    this.router.navigate(['/signup']);
  }
}