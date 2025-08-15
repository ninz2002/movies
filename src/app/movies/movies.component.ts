import { Component } from '@angular/core';
import { ApiService } from '../api.service'; 
import { AfterViewInit } from '@angular/core';
import { CardmComponent } from "../cards/cardm/cardm.component";
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-movies',
  imports: [CardmComponent,RouterLink],
  templateUrl: './movies.component.html',
  styleUrl: './movies.component.css'
})
export class MoviesComponent {
  movies: any;
  
  
  constructor(private apiService: ApiService) {
    this.loadPopularMovies();

  }

  loadPopularMovies() {
    const movieData: any[] = [];
    for (let i = 1; i <= 4; i++) {
      this.apiService.getMovies(i).subscribe((data: any) => {
        movieData.push(...data.results);
        if (i === 4) {
          this.movies = movieData;
        }
      });
    }
  }
}
  