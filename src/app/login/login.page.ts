import { Router } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { User } from '../interfaces/user';
import { LoadingController, ToastController } from '@ionic/angular';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit {
  public userLogin: User = {};

  private loading: any;
  constructor(public router: Router, 
    private loadingCtrl: LoadingController,
    private authService: AuthService,
    private toastCtrl: ToastController,
    ) { }

  ngOnInit() {
  }

  telaSenha() {
    this.router.navigateByUrl('/esqueci-senha');
  }

  abrirTabs(){
    this.router.navigateByUrl('/tabs');
  }
  
  async login() {
    await this.presentLoading();

    try {
      await this.authService.login(this.userLogin);
      this.abrirTabs();

    } catch (error) {
      let message: string;
      switch(error.code){
       case 'auth/user-not-found':
        message = 'Usuario não encontrado';
        break;
        case 'auth/wrong-password':
          message = 'Senha incorreta';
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
