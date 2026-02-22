import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { FocusAreaCardComponent } from './components/focus-area-card/focus-area-card.component';

@NgModule({
  declarations: [FocusAreaCardComponent],
  imports: [CommonModule, RouterModule],
  exports: [CommonModule, RouterModule, FocusAreaCardComponent]
})
export class SharedModule {}
