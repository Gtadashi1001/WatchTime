import { NavigationExtras, Router, ActivatedRoute } from '@angular/router';
/* eslint-disable @typescript-eslint/member-ordering*/
import { Component, OnInit, NgModule } from '@angular/core';
import { AlertController, ToastController } from '@ionic/angular';
import { get } from 'http';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
})
export class Tab3Page implements OnInit {
  moedas: number;
  nome: string;
  str: string;
  coin: number;
  mySource = '/assets/Padrao.png';
  constructor(
    public router: Router,
    public alertController: AlertController,
    private activatedRoute: ActivatedRoute
  ) {}

  //Métodos para o botão equipar habilitar e desabilitar
  disableButPa(habilitarPadrao) {
    this.coin = Number(this.str);
    console.log(this.coin);

    document
      .getElementById('habilitarPadrao')
      ?.setAttribute('disabled', 'false');

    document
      .getElementById('buyButtonPadrao')
      ?.setAttribute('disabled', 'true');
  }
  disableButA(habilitarAstronauta) {
    this.coin = Number(this.str);
    console.log(this.coin);
  if(this.coin >= 10000){
    document.getElementById('habilitarAstronauta')?.setAttribute('disabled', 'false');

    document.getElementById('buyButtonAstronauta')?.setAttribute('disabled', 'true');
  } else {
   this.presentAlert();
  }
  }
  disableButAF(habilitarAstronautaF) {
    this.coin = Number(this.str);
    console.log(this.coin);
  if(this.coin >= 10000){
    document.getElementById('habilitarAstronautaF')?.setAttribute('disabled', 'false');

    document.getElementById('buyButtonAstronautaF')?.setAttribute('disabled', 'true');
  } else {
   this.presentAlert();
  }
  }
  disableButF(habilitarFantasma) {
    this.coin = Number(this.str);
    console.log(this.coin);
    if(this.coin >= 15000){
    document
      .getElementById('habilitarFantasma')
      ?.setAttribute('disabled', 'false');
    document
      .getElementById('buyButtonFantasma')
      ?.setAttribute('disabled', 'true');
    }else {
      this.presentAlert();
     }
  }
  disableButJ(habilitarJetpack) {
    this.coin = Number(this.str);
    console.log(this.coin);
    if(this.coin >= 25000){
    document
      .getElementById('habilitarJetpack')
      ?.setAttribute('disabled', 'false');
    document
      .getElementById('buyButtonJetpack')
      ?.setAttribute('disabled', 'true');
    }else {
      this.presentAlert();
     }
  }
  disableButL(habilitarLegionario) {
    this.coin = Number(this.str);
    console.log(this.coin);
    if(this.coin >= 20000){
    document
      .getElementById('habilitarLegionario')
      ?.setAttribute('disabled', 'false');
    document
      .getElementById('buyButtonLegionario')
      ?.setAttribute('disabled', 'true');
    }else {
      this.presentAlert();
     }
  }
  disableButM(habilitarMagico) {
    this.coin = Number(this.str);
    console.log(this.coin);
    if(this.coin >= 35000){
    document
      .getElementById('habilitarMagico')
      ?.setAttribute('disabled', 'false');
    document
      .getElementById('buyButtonMagico')
      ?.setAttribute('disabled', 'true');
    }else {
      this.presentAlert();
     }
  }
  disableButN(habilitarNinja) {
    this.coin = Number(this.str);
    console.log(this.coin);
    if(this.coin >= 40000){
    document
      .getElementById('habilitarNinja')
      ?.setAttribute('disabled', 'false');
    document.getElementById('buyButtonNinja')?.setAttribute('disabled', 'true');
    }else {
      this.presentAlert();
     }
  }
  disableButNF(habilitarNinjaF) {
    this.coin = Number(this.str);
    console.log(this.coin);
    if(this.coin >= 40000){
    document
      .getElementById('habilitarNinjaF')
      ?.setAttribute('disabled', 'false');
    document.getElementById('buyButtonNinjaF')?.setAttribute('disabled', 'true');
    }else {
      this.presentAlert();
     }
  }

  disableButPi(habilitarPirata) {
    this.coin = Number(this.str);
    console.log(this.coin);
    if(this.coin >= 32000){
    document
      .getElementById('habilitarPirata')
      ?.setAttribute('disabled', 'false');
    document
      .getElementById('buyButtonPirata')
      ?.setAttribute('disabled', 'true');
    }else {
      this.presentAlert();
     }
  }
  disableButPiF(habilitarPirataF) {
    this.coin = Number(this.str);
    console.log(this.coin);
    if(this.coin >= 32000){
    document
      .getElementById('habilitarPirataF')
      ?.setAttribute('disabled', 'false');
    document
      .getElementById('buyButtonPirataF')
      ?.setAttribute('disabled', 'true');
    }else {
      this.presentAlert();
     }
  }
  disableButP(habilitarPistoleiro) {
    this.coin = Number(this.str);
    console.log(this.coin);
    if(this.coin >= 10000){
    document
      .getElementById('habilitarPistoleiro')
      ?.setAttribute('disabled', 'false');
    document
      .getElementById('buyButtonPistoleiro')
      ?.setAttribute('disabled', 'true');
    }else {
      this.presentAlert();
     }
  }
  disableButPA(habilitarPistoleira) {
    this.coin = Number(this.str);
    console.log(this.coin);
    if(this.coin >= 10000){
    document
      .getElementById('habilitarPistoleira')
      ?.setAttribute('disabled', 'false');
    document
      .getElementById('buyButtonPistoleira')
      ?.setAttribute('disabled', 'true');
    }else {
      this.presentAlert();
     }
  }
  disableButT(habilitarTerninho) {
    this.coin = Number(this.str);
    console.log(this.coin);
    if(this.coin >= 60000){
    document
      .getElementById('habilitarTerninho')
      ?.setAttribute('disabled', 'false');
    document
      .getElementById('buyButtonTerninho')
      ?.setAttribute('disabled', 'true');
    }else {
      this.presentAlert();
     }
  }
  disableButV(habilitarViking) {
    this.coin = Number(this.str);
    console.log(this.coin);
    if(this.coin >= 45000){
    document
      .getElementById('habilitarViking')
      ?.setAttribute('disabled', 'false');
    document
      .getElementById('buyButtonViking')
      ?.setAttribute('disabled', 'true');
    }else {
      this.presentAlert();
     }
  }

  /*telaAstronauta() {
    this.router.navigateByUrl('/astronauta');
  }
  */

  //equiparRoupa() {
  //this.router.navigateByUrl(`/tab2`);
  //document
  //.getElementById('localRoupa')
  //.setAttribute('src', '/src/assets/Astronauta.png');
  //}

  //abrirTela() {
  //this.router.navigateByUrl(`/tab2/${this.nome}`);
  //}

  ngOnInit() {
    this.str = this.activatedRoute.snapshot.paramMap.get('str');
  }

  mudar() {
    this.mySource = '/assets/Astronauta.png';
  }
  mudarF() {
    this.mySource = '/assets/AstronautaF.png';
  }
  mudar1() {
    this.mySource = '/assets/Fantasma.png';
  }
  mudar2() {
    this.mySource = '/assets/Jetpack.png';
  }
  mudar3() {
    this.mySource = '/assets/Legionário.png';
  }
  mudar4() {
    this.mySource = '/assets/Mágico.png';
  }
  mudar5() {
    this.mySource = '/assets/Ninja.png';
  }
  mudar5F() {
    this.mySource = '/assets/NinjaF.png';
  }
  mudar6() {
    this.mySource = '/assets/Pirata.png';
  }
  mudar6F() {
    this.mySource = '/assets/PirataF.png';
  }
  mudar7() {
    this.mySource = '/assets/Pistoleiro.png';
  }
  mudar7A() {
    this.mySource = '/assets/Pistoleira.png';
  }
  mudar8() {
    this.mySource = '/assets/Terninho.png';
  }
  mudar9() {
    this.mySource = '/assets/Viking.png';
  }
  mudarPadrao() {
    this.mySource = '/assets/Padrao.png';
  }
  async presentAlert() {
    const alert = await this.alertController.create({
      header: 'Ahhh, que pena :(',
      message: 'Sem experiência suficiente!',
      buttons: ['OK'],
    });

    await alert.present();
  }
}
