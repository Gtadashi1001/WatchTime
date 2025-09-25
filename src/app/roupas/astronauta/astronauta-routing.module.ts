import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AstronautaPage } from './astronauta.page';

const routes: Routes = [
  {
    path: '',
    component: AstronautaPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AstronautaPageRoutingModule {}
