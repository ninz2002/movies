import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../api.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-details-page',
  templateUrl: './details-page.component.html',
  styleUrls: ['./details-page.component.css'],
  imports: [RouterLink],
})
export class DetailsPageComponent implements OnInit {
  itemDetails: any;
  type: string = '';
  id: number = 0;
  similarItems: any[] = [];
  isLiked = false;
  isMarked = false;
  isSaved = false;

  @ViewChild('castContainer', { static: false }) castContainer!: ElementRef;

  constructor(private route: ActivatedRoute, private apiService: ApiService) {}

  ngOnInit() {
  this.route.params.subscribe(params => {
    this.type = params['type'];
    this.id = +params['id'];

    const keyBase = `${this.type}-${this.id}`;
    this.isLiked = localStorage.getItem(`${keyBase}-liked`) === 'true';
    this.isMarked = localStorage.getItem(`${keyBase}-marked`) === 'true';
    this.isSaved = localStorage.getItem(`${keyBase}-saved`) === 'true';

    // @ts-ignore
        const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]')
    // @ts-ignore
        const tooltipList = [...tooltipTriggerList].map(tooltipTriggerEl => new (window as any).bootstrap.Tooltip(tooltipTriggerEl))

    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (this.type === 'movie' || this.type === 'toprated') {
      this.apiService.getMovieDetails(this.id).subscribe(data => {
        this.itemDetails = data;
      });
      this.apiService.getSimilarMovies(this.id).subscribe((similar: any) => {
        this.similarItems = similar.results.slice(0, 7);
      });
    } else if (this.type === 'tv') {
      this.apiService.getTVShowDetails(this.id).subscribe(data => {
        this.itemDetails = data;
      });
      this.apiService.getSimilarTvshow(this.id).subscribe((similar: any) => {
        this.similarItems = similar.results.slice(0, 7);
      });
    }
  });
}


  scroll(section: string, scrollAmount: number) {
    let element: ElementRef | undefined;
    if (section === 'castContainer') {
      element = this.castContainer;
    }

    if (element && element.nativeElement) {
      element.nativeElement.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
      });
    }
  }

  getTitle(): string {
    return this.itemDetails?.title || this.itemDetails?.name || this.itemDetails?.original_title || 'No Title';
  }

  getOverview(): string {
    return this.itemDetails?.overview || 'No description available.';
  }

  getPoster(): string {
    return 'https://image.tmdb.org/t/p/w500' + (this.itemDetails?.poster_path || '');
  }

  getReleaseYear(): string {
    const date = this.itemDetails?.release_date || this.itemDetails?.first_air_date;
    return date ? date.slice(0, 4) : 'N/A';
  }

  getbg(): string {
    return 'https://image.tmdb.org/t/p/w500' + (this.itemDetails?.backdrop_path || '');
  }

  getRating(): number {
    const rating = this.itemDetails?.vote_average || 0;
    return Math.round(rating * 10) / 10;
  }

  getGenres(): string[] {
    return this.itemDetails?.genres?.map((genre: any) => genre.name) || [];
  }

  getRuntime(): string {
    const runtime = this.itemDetails?.runtime || this.itemDetails?.episode_run_time?.[0] || 0;
    return runtime ? `${Math.floor(runtime / 60)}h ${runtime % 60}m` : 'N/A';
  }

  getDirector(): string {
    const crew = this.itemDetails?.credits?.crew || [];
    const director = crew.find((member: any) => member.job === 'Director');
    return director ? director.name : 'N/A';
  }

  getCast(): { name: string, image: string }[] {
    return this.itemDetails?.credits?.cast?.slice(0, 20).map((c: any) => ({
      name: c.name,
      image: c.profile_path
        ? `https://image.tmdb.org/t/p/w185${c.profile_path}`
        : 'https://via.placeholder.com/150x225?text=No+Image'
    })) || [];
  }

  toggleLike() {
    this.isLiked = !this.isLiked;
    localStorage.setItem(`${this.type}-${this.id}-liked`, String(this.isLiked));  
  }

  toggleMark() {
    this.isMarked = !this.isMarked;
    localStorage.setItem(`${this.type}-${this.id}-marked`, String(this.isMarked));
  }

  toggleSave() {
    this.isSaved = !this.isSaved;
    localStorage.setItem(`${this.type}-${this.id}-saved`, String(this.isSaved));
  }
}
