import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ApiService } from '../api.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { debounceTime, distinctUntilChanged, Subject } from 'rxjs';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, FormsModule,RouterLink],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  private router = inject(Router);
  private api = inject(ApiService);
  private searchSubject = new Subject<string>();

  searchQuery = '';
  searchResults: any[] = [];

  constructor() {
    // Debounce search input
    this.searchSubject.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe(query => {
      if (query.trim()) {
        this.performSearch(query);
      } else {
        this.searchResults = [];
      }
    });
  }

  onSearchInput() {
    this.searchSubject.next(this.searchQuery);
  }

  onSearch(event?: Event) {
    if (event) {
      event.preventDefault();
    }
    
    if (this.searchQuery.trim()) {
      if (this.searchResults.length > 0) {
        this.selectMovie(this.searchResults[0]);
      } else {
        this.performSearch(this.searchQuery);
      }
    }
  }

  private performSearch(query: string) {
    this.api.searchMovies(query).subscribe({
      next: (response: any) => {
        this.searchResults = response.results?.slice(0, 5) || [];
      },
      error: (error) => {
        console.error('Search error:', error);
        this.searchResults = [];
      }
    });
  }

  selectMovie(movie: any) {
    this.router.navigate(['/details', 'movie', movie.id]);
    this.searchQuery = '';
    this.searchResults = [];
  }
}