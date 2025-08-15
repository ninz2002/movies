import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cardtv',
  imports: [RouterLink],
  templateUrl: './cardtv.component.html',
  styleUrl: './cardtv.component.css'
})
export class CardtvComponent {

  @Input() tvShow:any;
}
