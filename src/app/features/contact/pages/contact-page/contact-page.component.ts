import { Component } from '@angular/core';
import { LINKEDIN_URL } from '../../../../core/constants/site-content.constants';

@Component({
  selector: 'app-contact-page',
  standalone: false,
  templateUrl: './contact-page.component.html',
  styleUrl: './contact-page.component.scss'
})
export class ContactPageComponent {
  readonly linkedInUrl = LINKEDIN_URL;
}
