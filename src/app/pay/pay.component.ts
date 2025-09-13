import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-pay',
  standalone: true,
  imports: [RouterLink,RouterLinkActive],
  templateUrl: './pay.component.html',
  styleUrl: './pay.component.css'
})
export class PayComponent {

  confirm():any{
    window.alert(" Order Successfully ")
  }

}
