import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h1>Welcome</h1>
    <p>
      This is a simple Angular SPA showing:
    </p>
    <ul>
      <li>Client-side navigation (Router)</li>
      <li>HTTP requests via a service</li>
      <li>Reactive forms with validation</li>
    </ul>
    <p>Use the navigation above to explore.</p>
  `,
  styles: [``]
})
export class HomeComponent {}
