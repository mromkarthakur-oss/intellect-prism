import { NgModule } from '@angular/core';

import { SharedModule } from '../../shared/shared.module';
import { FocusPageComponent } from './pages/focus-page/focus-page.component';
import { FocusRoutingModule } from './focus-routing.module';

@NgModule({
  declarations: [FocusPageComponent],
  imports: [SharedModule, FocusRoutingModule]
})
export class FocusModule {}
