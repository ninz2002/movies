import { Component, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { ApiService } from '../api.service';
import { CardmComponent } from '../cards/cardm/cardm.component';
import { CardtvComponent } from "../cards/cardtv/cardtv.component";
import { CardtComponent } from "../cards/cardt/cardt.component";
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-home-page',
  imports: [CardmComponent, CardtvComponent, CardtComponent, CommonModule,RouterLink],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.css'
})
export class HomePageComponent implements AfterViewInit {

  movies: any;
  tvShows: any;
  topRated: any;

  // ViewChild references for scroll containers
  @ViewChild('moviesContainer',{static: false}) moviesContainer!: ElementRef;
  @ViewChild('tvShowsContainer',{static: false}) tvShowsContainer!: ElementRef;
  @ViewChild('topRatedContainer',{static: false}) topRatedContainer!: ElementRef;

  constructor(private apiService: ApiService) {
    this.apiService.getMovies().subscribe((data: any) => {
      this.movies = data.results;
    });
    this.apiService.getTVShows().subscribe((data: any) => {
      this.tvShows = data.results;
    });
    this.apiService.getTopRated().subscribe((data: any) => {
      this.topRated = data.results;
    });
  }

  // Universal scroll method for all sections
  scroll(section: string, scrollAmount: number) {
    let element: ElementRef;
    
    switch(section) {
      case 'moviesContainer': 
        element = this.moviesContainer; 
        break;
      case 'tvShowsContainer': 
        element = this.tvShowsContainer; 
        break;
      case 'topRatedContainer': 
        element = this.topRatedContainer; 
        break;
      default: 
        return;
    }
    
    if (element && element.nativeElement) {
    element.nativeElement.scrollBy({
      left: scrollAmount,
      behavior: 'smooth'
    });
  } else {
    console.log('Element not found for section:', section);
  }
}

  ngAfterViewInit() {
    // Initialize Bootstrap carousel after view is loaded
    setTimeout(() => {
      const carouselElement = document.getElementById('carouselExample');
      if (carouselElement && (window as any).bootstrap) {
        new (window as any).bootstrap.Carousel(carouselElement, {
          interval: 3000,
          ride: 'carousel'
        });
      }
    }, 100);
  }
}