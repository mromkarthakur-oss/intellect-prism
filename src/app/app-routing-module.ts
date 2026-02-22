import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { LayoutShellComponent } from './layout/layout-shell.component';

const routes: Routes = [
  {
    path: '',
    component: LayoutShellComponent,
    children: [
      {
        path: '',
        loadChildren: () => import('./features/home/home.module').then((m) => m.HomeModule)
      },
      {
        path: 'about',
        loadChildren: () => import('./features/about/about.module').then((m) => m.AboutModule)
      },
      {
        path: 'focus',
        loadChildren: () => import('./features/focus/focus.module').then((m) => m.FocusModule)
      },
      {
        path: 'research',
        loadChildren: () => import('./features/research/research.module').then((m) => m.ResearchModule)
      },
      {
        path: 'contact',
        loadChildren: () => import('./features/contact/contact.module').then((m) => m.ContactModule)
      }
    ]
  },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'enabled' })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
