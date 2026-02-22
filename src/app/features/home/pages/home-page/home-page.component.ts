import { Component } from '@angular/core';

import {
  ORG_NAME,
  ORG_TAGLINE,
  OVERVIEW_SHORT
} from '../../../../core/constants/site-content.constants';

@Component({
  selector: 'app-home-page',
  standalone: false,
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss'
})
export class HomePageComponent {
  readonly title = ORG_NAME;
  readonly tagline = ORG_TAGLINE;
  readonly overview = OVERVIEW_SHORT;
}
