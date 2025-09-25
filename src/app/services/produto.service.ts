import { Injectable } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { Produto } from '../model/Produto';

@Injectable({
  providedIn: 'root'
})
export class ProdutoService {

  constructor(private afs: AngularFirestore) { }

  salvar(produto: Produto){
    return this.afs.collection('produtos').add({ ...produto })

  }
  alterar(produto: Produto){
    return this.afs.collection('produtos').doc(produto.id).update({ ...produto })

  }
}
