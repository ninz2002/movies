 origimport { Routes } from '@angular/router';
import { HomePageComponent } from './home-page/home-page.component';
import { GenreComponent } from './genres/genres.component';
import { MoviesComponent } from './movies/movies.component';
import { TVShowComponent } from './tv-show/tv-show.component';
import { TopRatedComponent } from './top-rated/top-rated.component';
import { DetailsPageComponent } from './details-page/details-page.component';

export const routes: Routes = [
    {
        path: '', component: HomePageComponent
    },
    {
        path: 'genres/:genreName', component: GenreComponent
    },
    {
        path: 'movies', component: MoviesComponent
    },
    {
        path: 'tv-show', component: TVShowComponent
    },
    {
        path: 'topRated', component: TopRatedComponent
    },
    {
        path: 'details/:type/:id', component: DetailsPageComponent
    }
];
