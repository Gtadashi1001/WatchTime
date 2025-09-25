import { Router } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { User } from '../interfaces/user';
import { AuthService } from '../services/auth.service';
import { LoadingController, ToastController } from '@ionic/angular';

@Component({
  selector: 'app-cadastro',
  templateUrl: './cadastro.page.html',
  styleUrls: ['./cadastro.page.scss'],
})
export class CadastroPage implements OnInit {

  public userRegister: User = {};
  private loading: any;

  constructor(private router:Router,
    private authService: AuthService,
    private loadingCtrl: LoadingController,
    private toastCtrl: ToastController,
    ) {

  }

  ngOnInit() {
  }

  abrirTabs(){
    this.router.navigateByUrl('/tabs');
  }
  async register() {
    await this.presentLoading();
    
    try {
      await this.authService.register(this.userRegister);
      this.abrirTabs();
    } catch (error) {
      let message: string;
      switch(error.code){
        case 'auth/email-already-in-use':
        message = 'E-mail sendo utilizado'
        break;
        case 'auth/invalid-email':
        message = 'E-mail inválido'
        break;
      }
      this.presentToast(message);
    } finally {
      this.loading.dismiss();
    }
  }
  async presentLoading() {
    this.loading = await this.loadingCtrl.create({ message: 'Aguarde...' });
    return this.loading.present();
  }

  async presentToast(message: string) {
    const toast = await this.toastCtrl.create({ message, duration: 2000 });
    toast.present();
  }
}
