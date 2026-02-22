import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ResearchPageComponent } from './pages/research-page/research-page.component';

const routes: Routes = [{ path: '', component: ResearchPageComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ResearchRoutingModule {}
