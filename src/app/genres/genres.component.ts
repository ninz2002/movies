import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../api.service';
import { CommonModule } from '@angular/common';
import { CardmComponent } from '../cards/cardm/cardm.component';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-genre',
  standalone: true,
  imports: [CommonModule, CardmComponent],
  templateUrl: './genres.component.html',
  styleUrl: './genres.component.css'
})
export class GenreComponent {
  private route = inject(ActivatedRoute);
  private api = inject(ApiService);

  genreName = '';
  genreMovies: any[] = [];
  isLoading = false;

  readonly genreMap: Record<string, number> = {
    action: 28,
    comedy: 35,
    drama: 18,
    thriller: 53,
    horror: 27,
    romance: 10749,
    'sci-fi': 878
  };

  constructor() {
    this.route.paramMap.subscribe(params => {
      const genreParam = params.get('genreName')?.toLowerCase() ?? '';
      this.genreName = genreParam;

      const genreId = this.genreMap[genreParam];
      if (genreId) {
        this.loadGenreMovies(genreId.toString());
      }
    });
  }

  private loadGenreMovies(genreId: string) {
    this.isLoading = true;
    this.genreMovies = [];

    // Get first 4 pages (usually 20 movies per page = 80 movies total)
    const requests = [];
    for (let page = 1; page <= 4; page++) {
      requests.push(this.api.getGenreType(genreId, page));
    }

    forkJoin(requests).subscribe({
      next: (responses: any[]) => {
        // Combine all results
        responses.forEach(response => {
          if (response && response.results) {
            this.genreMovies = [...this.genreMovies, ...response.results];
          }
        });
        
        // Limit to exactly 70 movies if you want
        this.genreMovies = this.genreMovies.slice(0, 70);
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading genre movies:', error);
        this.isLoading = false;
      }
    });
  }
}