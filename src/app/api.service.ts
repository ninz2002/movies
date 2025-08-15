import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { TMDB_API_KEY, TMDB_BASE_URL } from './app.constants';
import { Observable, forkJoin } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  addToWatchList(item: any): Observable<any> {
    return this.http.post('/api/watchlist', item);
  }

  constructor(private http: HttpClient) { }

  getGenres() {
    return this.http.get(`${TMDB_BASE_URL}/genre/movie/list?api_key=${TMDB_API_KEY}`)
  }

searchMovies(query: string) {
  return this.http.get(`${TMDB_BASE_URL}/search/movie?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(query)}`);
}

  getMovies(page: number = 1): Observable<any>{
    return this.http.get(`${TMDB_BASE_URL}/movie/popular?api_key=${TMDB_API_KEY}&page=${page}`)
  }

  getTVShows(page: number = 1): Observable<any>{
    return this.http.get(`${TMDB_BASE_URL}/tv/popular?api_key=${TMDB_API_KEY}&page=${page}`)
  }

  getTopRated(page: number = 1): Observable<any>{
    return this.http.get(`${TMDB_BASE_URL}/movie/top_rated?api_key=${TMDB_API_KEY}&page=${page}`)
  }

  getGenreType(genre: string, page: number = 1) {
    return this.http.get(`${TMDB_BASE_URL}/discover/movie?api_key=${TMDB_API_KEY}&with_genres=${genre}&page=${page}`)
  }

  getMoviesByGenres(genres: string[], page: number = 1) {
    const genreIds = genres.join(',');
    return this.http.get(`${TMDB_BASE_URL}/discover/movie?api_key=${TMDB_API_KEY}&with_genres=${genreIds}&page=${page}`)
  }

  getMultipleGenrePages(genre: string, totalPages: number = 3): Observable<any[]> {
    const requests = [];
    for (let i = 1; i <= totalPages; i++) {
      requests.push(this.getGenreType(genre, i));
    }
    return forkJoin(requests);
  }

 getMovieDetails(id: number): Observable<any> {
  return this.http.get(`${TMDB_BASE_URL}/movie/${id}?api_key=${TMDB_API_KEY}&append_to_response=credits`);
}

getTVShowDetails(id: number): Observable<any> {
  return this.http.get(`${TMDB_BASE_URL}/tv/${id}?api_key=${TMDB_API_KEY}&append_to_response=credits`);
}

getSimilarMovies(id: number) {
  return this.http.get(`${TMDB_BASE_URL}/movie/${id}/similar?api_key=${TMDB_API_KEY}`);
}

getSimilarTvshow(id: number) {
  return this.http.get(`${TMDB_BASE_URL}/tv/${id}/similar?api_key=${TMDB_API_KEY}`);
}
}