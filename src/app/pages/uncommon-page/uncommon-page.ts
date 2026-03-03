import { Component, signal } from '@angular/core';
import { Card } from "../../components/card/card";
import { AsyncPipe, I18nSelectPipe, JsonPipe, KeyValuePipe, TitleCasePipe } from '@angular/common';

const client1 = {
  name: 'Sebastián',
  gender: 'male',
  age: 29,
  address: 'Antigua G.'
}
const client2 = {
  name: 'Karen',
  gender: 'female',
  age: 31,
  address: 'Antigua G.'
}

@Component({
  selector: 'app-uncommon-page',
  imports: [Card, I18nSelectPipe, JsonPipe, KeyValuePipe, TitleCasePipe, AsyncPipe],
  templateUrl: './uncommon-page.html',
  styleUrl: './uncommon-page.css',
})


export default class UncommonPage {
  //i18n select
  client = signal(client1)

  invitationMap = {
    male: 'invitarlo',
    female: 'invitarla'
  }

  changeClient(){
    if (this.client() === client1) {
      this.client.set(client2)
      return
    }
    this.client.set(client1)
  }

  //keyvaluepipe
  profile = {
    name: 'Sebastián',
    age: 29,
    address: 'Antigua G.'
  }

  //Async Pipe
   promiseValue: Promise<string> = new Promise((resolve, reject) => {
     setTimeout(()=>{
      resolve('Tenemos data en la promesa')
     }, 3500)
   })
}
