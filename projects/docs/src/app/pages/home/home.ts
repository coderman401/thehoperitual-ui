import { Component, ChangeDetectionStrategy, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonComponent } from '@kinetic-ui/core/button';

@Component({
  selector: 'doc-home-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink, ButtonComponent],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomePageComponent {}
