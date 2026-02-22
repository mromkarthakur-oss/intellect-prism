import { Component } from '@angular/core';

import { FOCUS_AREAS } from '../../../../core/constants/site-content.constants';

@Component({
  selector: 'app-focus-page',
  standalone: false,
  templateUrl: './focus-page.component.html',
  styleUrl: './focus-page.component.scss'
})
export class FocusPageComponent {
  readonly focusAreas = FOCUS_AREAS;
}
