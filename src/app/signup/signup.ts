import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
    selector: 'app-signup',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './signup.html',
    styleUrls: ['../login/login.css']
})
export class SignupComponent {
    name = '';
    email = '';
    password = '';
    constructor(private router: Router) { }
    signup() {
        if (!this.name || !this.email || !this.password) {
            alert('Please fill all fields!');
            return;
        }
        // Backend la pathav - Atlas madhe save hoil
        fetch('https://skincare-r887.onrender.com', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: this.name, email: this.email, password: this.password })
        })
            .then(res => res.json())
            .then(data => {
                if (data.ok) {
                    alert('Account Created! Now you can Login 💖');
                    this.router.navigate(['/login']);
                } else {
                    alert(data.msg || 'Signup fail zala!');
                }
            })
            .catch(err => {
                console.log(err);
                alert('Backend chalu ahe ka check kar! node server.js');
            });
    }
    goLogin() {
        this.router.navigate(['/login']);
    }
}