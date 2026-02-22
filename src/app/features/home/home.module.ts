import { NgModule } from '@angular/core';

import { SharedModule } from '../../shared/shared.module';
import { HomePageComponent } from './pages/home-page/home-page.component';
import { HomeRoutingModule } from './home-routing.module';

@NgModule({
  declarations: [HomePageComponent],
  imports: [SharedModule, HomeRoutingModule]
})
export class HomeModule {}
