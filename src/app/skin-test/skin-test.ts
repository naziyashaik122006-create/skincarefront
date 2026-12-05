import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skin-test',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skin-test.html',
  styleUrls: ['./skin-test.css']
})
export class SkinTestComponent {
  current = 0;
  done = false;
  scores: any = { oily: 0, dry: 0, sensitive: 0 };
  result = '';
  resultDesc = '';
  recommend = '';

  questions = [
    { q: 'How does your skin feel after washing?', options: ['💧 Oily / Shiny', '🍂 Dry / Tight', '🌸 Sensitive / Red'] },
    { q: 'How does your face look in the afternoon?', options: ['💧 Very oily / Shiny', '🍂 Dry / Flaky', '🌸 Red / Irritated'] },
    { q: 'How often do you get pimples?', options: ['💧 Very often', '🍂 Almost never', '🌸 When I use new products'] },
  ];

  next(opt: string) {
    if (opt.includes('Oily') || opt.includes('oily') || opt.includes('Shiny') || opt.includes('often')) this.scores.oily++;
    else if (opt.includes('Dry') || opt.includes('Flaky') || opt.includes('never')) this.scores.dry++;
    else this.scores.sensitive++;

    if (this.current < this.questions.length - 1) this.current++;
    else this.showResult();
  }

  showResult() {
    this.done = true;
    if (this.scores.oily >= this.scores.dry && this.scores.oily >= this.scores.sensitive) {
      this.result = 'Oily Skin';
      this.resultDesc = 'Your skin produces excess oil. You need oil-control products for a fresh, matte look.';
      this.recommend = 'Hydra Face Wash + Rose Glow Toner';
    } else if (this.scores.dry >= this.scores.sensitive) {
      this.result = 'Dry Skin';
      this.resultDesc = 'Your skin needs deep hydration. You need rich, moisturizing products.';
      this.recommend = 'Dew Moisturizer + Glow Face Oil';
    } else {
      this.result = 'Sensitive Skin';
      this.resultDesc = 'Your skin is delicate. You need gentle, soothing products.';
      this.recommend = 'Aloe Vera Gel + Dew Moisturizer';
    }

    // --- HECH MAIN FIX AHE - Quiz Backend la Save ---
    fetch('https://skincare-r887.onrender.com', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: localStorage.getItem('userName') || 'Guest',
        skinType: this.result,
        result: this.recommend
      })
    })
      .then(res => res.json())
      .then(data => console.log('Quiz saved!', data))
      .catch(err => console.log('Quiz save error:', err));
  }

  restart() {
    this.current = 0;
    this.done = false;
    this.scores = { oily: 0, dry: 0, sensitive: 0 };
  }
}