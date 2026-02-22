import { NgModule } from '@angular/core';

import { SharedModule } from '../../shared/shared.module';
import { ResearchPageComponent } from './pages/research-page/research-page.component';
import { ResearchRoutingModule } from './research-routing.module';

@NgModule({
  declarations: [ResearchPageComponent],
  imports: [SharedModule, ResearchRoutingModule]
})
export class ResearchModule {}
