import { Component } from '@angular/core';
import { LINKEDIN_URL, ORG_NAME } from '../../../core/constants/site-content.constants';

@Component({
  selector: 'app-footer',
  standalone: false,
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  readonly orgName = ORG_NAME;
  readonly linkedInUrl = LINKEDIN_URL;
  readonly currentYear = new Date().getFullYear();
}
