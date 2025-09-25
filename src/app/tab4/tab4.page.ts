import { Component } from '@angular/core';
import { AlertController, LoadingController } from '@ionic/angular';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-tab4',
  templateUrl: 'tab4.page.html',
  styleUrls: ['tab4.page.scss']
})
export class Tab4Page {
  private loading: any;

  constructor(private alertController: AlertController, public router: Router,
     private authService: AuthService,
    private loadingCtrl: LoadingController,
  ) {}



  telaSobre() {
    this.router.navigateByUrl('/sobre');
  }

  async alerta() {
    const alert = await this.alertController.create({
      header: 'Sair',
      message: 'Tem certeza que deseja sair de sua conta?',
      buttons:[
        {
          text: 'Cancelar',
          role: 'cancel',
          handler: () => {

          },
        },
        {
          text: 'OK',
          role: 'confirm',
          handler: () => {

            this.router.navigateByUrl('/bem-vindo');
          },
        },
      ],
    });

    await alert.present();
  }

  whats(){
    this.abrirUrl('https://api.whatsapp.com/send?phone=5511992454242&text=');
  }
  abrirUrl(url: string) {
    window.open(url, '_blank').focus();
  }
 
  logout(){
    this.router.navigateByUrl('/bem-vindo')
}
}
