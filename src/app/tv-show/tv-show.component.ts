import { Component } from '@angular/core';
import { ApiService } from '../api.service';
import { CardmComponent } from "../cards/cardm/cardm.component";
import { CardtvComponent } from "../cards/cardtv/cardtv.component";
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-tv-show',
  imports: [ CardtvComponent,RouterLink],
  templateUrl: './tv-show.component.html',
  styleUrl: './tv-show.component.css'
})
export class TVShowComponent {
   tvshows: any;
    
    
    constructor(private apiService: ApiService) {
      this.loadPopularTVShows();
  
    }
  
    loadPopularTVShows() {
      const tvshowData: any[] = [];
      for (let i = 1; i <= 4; i++) {
        this.apiService.getTVShows(i).subscribe((data: any) => {
          tvshowData.push(...data.results);
          if (i === 4) {
            this.tvshows = tvshowData;
          }
        });
      }
    }
}
