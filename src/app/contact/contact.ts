import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contact.html',
  styles: [`
    .contact-wrap { background: #fff9f9; min-height: 100vh; padding: 0 0 60px; font-family: 'Segoe UI', Arial, sans-serif; }
    .contact-hero { text-align: center; padding: 30px 20px 10px; }
    .contact-hero h1 { font-size: 38px; font-weight: 800; color: #1a1a1a; margin: 0; }
    .contact-hero p { font-size: 18px; color: #777; margin: 8px 0 0; }
    .contact-main { display: flex; gap: 30px; max-width: 1100px; margin: 30px auto; padding: 0 25px; align-items: stretch; }
    .contact-left { flex: 1; display: flex; flex-direction: column; gap: 16px; }
    .info-card { background: #ffeef2; border-radius: 14px; padding: 20px; display: flex; align-items: center; gap: 16px; flex: 1; }
    .info-icon { background: #ff8fab; color: white; width: 48px; height: 48px; min-width: 48px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 22px; }
    .info-card b { display: block; font-size: 19px; color: #1a1a1a; margin-bottom: 4px; }
    .info-card span:last-child { font-size: 16px; color: #555; }
    .contact-form-box { flex: 1.1; background: white; border-radius: 16px; padding: 28px; box-shadow: 0 6px 20px rgba(0,0,0,0.06); display: flex; flex-direction: column; }
    .contact-form-box h2 { font-size: 24px; font-weight: 800; color: #1a1a1a; margin: 0 0 20px; }
    .contact-form-box label { font-size: 16px; font-weight: 600; color: #333; margin: 0 0 6px; text-align: left; }
    .contact-form-box input, .contact-form-box textarea { width: 100%; background: #f3e8ea; border: none; outline: none; border-radius: 8px; padding: 13px 14px; font-size: 16px; margin-bottom: 16px; font-family: inherit; box-sizing: border-box; resize: none; }
    .send-btn { background: #ff6b8a; color: white; border: none; border-radius: 8px; padding: 14px; font-size: 17px; font-weight: 700; cursor: pointer; }
    .send-btn:active { transform: scale(0.98); }
    .success-box { background: #d4edda; color: #155724; padding: 12px; border-radius: 8px; font-size: 15px; font-weight: 600; margin-bottom: 14px; text-align: center; }
    .map-box { max-width: 1050px; margin: 0 auto; padding: 22px 22px 16px; background: white; border-radius: 16px; box-shadow: 0 6px 20px rgba(0,0,0,0.05); }
    .map-box h3 { font-size: 20px; font-weight: 800; text-align: left; margin: 0 0 14px; color: #1a1a1a; }
    .map-link { position: relative; display: block; border-radius: 12px; overflow: hidden; }
    .map-img { width: 100%; height: 280px; object-fit: cover; display: block; border-radius: 12px; }
    .map-badge { position: absolute; bottom: 12px; left: 50%; transform: translateX(-50%); background: rgba(0,0,0,0.7); color: white; padding: 8px 16px; border-radius: 20px; font-size: 14px; font-weight: 600; white-space: nowrap; }
    .map-text { font-size: 15px; color: #555; text-align: center; margin: 12px 0 0; }
    @media (max-width: 700px) { .contact-main { flex-direction: column; } }
  `]
})
export class ContactComponent {
  sent = false;

  sendMessage(nameEl: HTMLInputElement, emailEl: HTMLInputElement, msgEl: HTMLTextAreaElement) {
    const name = nameEl.value.trim();
    const email = emailEl.value.trim();
    const msg = msgEl.value.trim();

    if (!name || !email || !msg) {
      alert('Please fill all fields - Name, Email, Message');
      return;
    }

    // Fakt Backend la Message pathavto - WhatsApp Nahi!
    fetch('http://localhost:5000/api/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: name, email: email, message: msg })
    })
      .then(res => res.json())
      .then(data => {
        if (data.ok) {
          this.sent = true;
          nameEl.value = '';
          emailEl.value = '';
          msgEl.value = '';
          setTimeout(() => this.sent = false, 5000);
        } else {
          alert('Message fail zala, parat try kar!');
        }
      })
      .catch(err => {
        console.log(err);
        alert('Backend chalu ahe ka check kar! Backend madhe node server.js kar.');
      });
  }
}