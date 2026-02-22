import { Component } from '@angular/core';

import { OVERVIEW_FULL } from '../../../../core/constants/site-content.constants';

@Component({
  selector: 'app-about-page',
  standalone: false,
  templateUrl: './about-page.component.html',
  styleUrl: './about-page.component.scss'
})
export class AboutPageComponent {
  readonly overview = OVERVIEW_FULL;
}
