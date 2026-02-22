import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NavLink } from '../../../core/interfaces/nav-link.interface';

@Component({
  selector: 'app-navigation',
  standalone: false,
  templateUrl: './navigation.component.html',
  styleUrl: './navigation.component.scss'
})
export class NavigationComponent {
  @Input({ required: true }) links: NavLink[] = [];
  @Input() isOpen = false;
  @Input() id = 'site-navigation';
  @Output() linkClick = new EventEmitter<void>();
}
