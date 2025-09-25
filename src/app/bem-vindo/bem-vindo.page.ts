import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';


@Component({
  selector: 'app-bem-vindo',
  templateUrl: './bem-vindo.page.html',
  styleUrls: ['./bem-vindo.page.scss'],
})
export class BemVindoPage implements OnInit {

  constructor(public router: Router) { }

  telaLogin() {
    this.router.navigateByUrl('/login');
  }

  telaCadastro() {
    this.router.navigateByUrl('/cadastro');
  }
  ngOnInit() {
  }

}
