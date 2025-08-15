import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cardm',
  imports: [RouterLink],
  templateUrl: './cardm.component.html',
  styleUrl: './cardm.component.css'
})
export class CardmComponent {
  @Input() movie:any;
}
