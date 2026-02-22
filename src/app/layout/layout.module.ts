import { NgModule } from '@angular/core';

import { SharedModule } from '../shared/shared.module';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { NavigationComponent } from './components/navigation/navigation.component';
import { LayoutShellComponent } from './layout-shell.component';

@NgModule({
  declarations: [HeaderComponent, FooterComponent, NavigationComponent, LayoutShellComponent],
  imports: [SharedModule],
  exports: [LayoutShellComponent]
})
export class LayoutModule {}
