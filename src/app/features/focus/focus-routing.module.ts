import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { FocusPageComponent } from './pages/focus-page/focus-page.component';

const routes: Routes = [{ path: '', component: FocusPageComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FocusRoutingModule {}
