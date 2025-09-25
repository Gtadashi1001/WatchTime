import { Component, OnInit } from '@angular/core';
import { NavigationExtras, Router } from '@angular/router';

@Component({
  selector: 'app-astronauta',
  templateUrl: './astronauta.page.html',
  styleUrls: ['./astronauta.page.scss'],
})
export class AstronautaPage implements OnInit {

  constructor(public router: Router) { }

  ngOnInit() {
  }

}
