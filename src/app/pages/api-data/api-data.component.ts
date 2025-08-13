import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService, Post } from '../../services/api.service';

@Component({
  selector: 'app-api-data',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>API Data</h2>

    <div *ngIf="loading">Loading posts...</div>
    <div *ngIf="error" class="error">Failed to load data. Try again later.</div>

    <ul *ngIf="posts?.length">
      <li *ngFor="let p of posts" class="card">
        <h3>{{ p.title }}</h3>
        <p>{{ p.body }}</p>
        <small>Post #{{ p.id }} • User {{ p.userId }}</small>
      </li>
    </ul>
  `,
  styles: [`
    .card { border:1px solid #e5e7eb; border-radius:12px; padding:14px; margin:12px 0; background:#fff; }
    .error { color:#b91c1c; background:#fee2e2; padding:10px 12px; border-radius:8px; }
  `]
})
export class ApiDataComponent implements OnInit {
  posts: Post[] = [];
  loading = false;
  error = false;

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loading = true;
    this.error = false;
    this.api.getPosts(8).subscribe({
      next: (data) => { this.posts = data; this.loading = false; },
      error: () => { this.error = true; this.loading = false; }
    });
  }
}
