import { Component } from '@angular/core';
import { ApiService } from '../api.service';
import { CardtComponent } from "../cards/cardt/cardt.component";
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-top-rated',
  imports: [CardtComponent,RouterLink],
  templateUrl: './top-rated.component.html',
  styleUrl: './top-rated.component.css'
})
export class TopRatedComponent {
  topRated: any;
    
    
    constructor(private apiService: ApiService) {
      this.loadPopularRates();
  
    }
  

    loadPopularRates() {
      const topData: any[] = [];
      for (let i = 1; i <= 4; i++) {
        this.apiService.getTopRated(i).subscribe((data: any) => {
          topData.push(...data.results);
          if (i === 4) {
            this.topRated = topData;
          }
        });
      }
    }
}
