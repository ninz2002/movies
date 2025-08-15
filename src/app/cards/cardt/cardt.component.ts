import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cardt',
  imports: [RouterLink],
  templateUrl: './cardt.component.html',
  styleUrl: './cardt.component.css'
})
export class CardtComponent {

  @Input() toprated:any;
}
