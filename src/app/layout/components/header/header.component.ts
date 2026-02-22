import { Component } from '@angular/core';

import { NAV_LINKS } from '../../../core/constants/navigation.constants';
import { ORG_NAME } from '../../../core/constants/site-content.constants';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  readonly orgName = ORG_NAME;
  readonly navLinks = NAV_LINKS;
  isNavOpen = false;

  toggleNav(): void {
    this.isNavOpen = !this.isNavOpen;
  }

  closeNav(): void {
    this.isNavOpen = false;
  }
}
