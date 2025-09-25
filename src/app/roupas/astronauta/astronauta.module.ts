import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { AstronautaPageRoutingModule } from './astronauta-routing.module';

import { AstronautaPage } from './astronauta.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    AstronautaPageRoutingModule
  ],
  declarations: [AstronautaPage]
})
export class AstronautaPageModule {}
