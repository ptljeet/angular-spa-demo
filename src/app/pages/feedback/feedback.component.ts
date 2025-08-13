import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-feedback',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <h2>Feedback</h2>
    <form [formGroup]="form" (ngSubmit)="onSubmit()" class="form">
      <div class="field">
        <label for="name">Name</label>
        <input id="name" type="text" formControlName="name" />
        <div class="hint" *ngIf="submitted && c['name']?.errors">
          <span *ngIf="c['name']?.errors?.['required']">Name is required.</span>
          <span *ngIf="c['name']?.errors?.['minlength']">Min 2 characters.</span>
        </div>
      </div>

      <div class="field">
        <label for="email">Email</label>
        <input id="email" type="email" formControlName="email" />
        <div class="hint" *ngIf="submitted && c['email']?.errors">
          <span *ngIf="c['email']?.errors?.['required']">Email is required.</span>
          <span *ngIf="c['email']?.errors?.['email']">Enter a valid email.</span>
        </div>
      </div>

      <div class="field">
        <label for="message">Message</label>
        <textarea id="message" rows="4" formControlName="message"></textarea>
        <div class="hint" *ngIf="submitted && c['message']?.errors">
          <span *ngIf="c['message']?.errors?.['required']">Message is required.</span>
          <span *ngIf="c['message']?.errors?.['minlength']">Min 10 characters.</span>
        </div>
      </div>

      <button type="submit">Submit</button>

      <p class="success" *ngIf="success">Thanks! Your feedback was recorded (locally).</p>
    </form>
  `,
  styles: [`
    .form { max-width:540px; background:#fff; border:1px solid #e5e7eb; border-radius:12px; padding:18px; }
    .field { display:flex; flex-direction:column; margin-bottom:14px; }
    label { font-weight:600; margin-bottom:6px; }
    input, textarea { padding:10px; border:1px solid #cbd5e1; border-radius:8px; outline:none; }
    input:focus, textarea:focus { border-color:#6366f1; }
    .hint { color:#b91c1c; margin-top:6px; font-size:.9rem; }
    button { padding:10px 14px; border-radius:8px; border:none; background:#111827; color:#fff; cursor:pointer; }
    button:hover { background:#1f2937; }
    .success { color:#065f46; background:#d1fae5; padding:10px; border-radius:8px; margin-top:10px; }
  `]
})
export class FeedbackComponent {
  submitted = false;
  success = false;

  form!: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      message: ['', [Validators.required, Validators.minLength(10)]],
    });
  }

  // convenience accessor for template
  get c() {
    return this.form.controls;
  }

  onSubmit() {
    this.submitted = true;
    this.success = false;
    if (this.form.invalid) return;

    console.log('Feedback:', this.form.value);
    this.success = true;
    this.form.reset();
    this.submitted = false;
  }
}
