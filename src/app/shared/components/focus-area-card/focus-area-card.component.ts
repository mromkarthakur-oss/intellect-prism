import { Component, Input } from '@angular/core';
import { FocusArea } from '../../../core/models/focus-area.model';

@Component({
  selector: 'app-focus-area-card',
  standalone: false,
  templateUrl: './focus-area-card.component.html',
  styleUrl: './focus-area-card.component.scss'
})
export class FocusAreaCardComponent {
  @Input({ required: true }) area!: FocusArea;
}
