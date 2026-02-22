import { NgModule } from '@angular/core';

import { SharedModule } from '../../shared/shared.module';
import { ContactPageComponent } from './pages/contact-page/contact-page.component';
import { ContactRoutingModule } from './contact-routing.module';

@NgModule({
  declarations: [ContactPageComponent],
  imports: [SharedModule, ContactRoutingModule]
})
export class ContactModule {}
