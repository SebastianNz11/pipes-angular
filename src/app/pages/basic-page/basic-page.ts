import { DatePipe, LowerCasePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { Component, effect, inject, signal } from '@angular/core';
import { availableLocale, LocaleService } from '../../services/locale-service';

@Component({
  selector: 'app-basic-page',
  imports: [LowerCasePipe, UpperCasePipe, TitleCasePipe, DatePipe],
  templateUrl: './basic-page.html',
  styleUrl: './basic-page.css',
})
export default class BasicPage {
  localService = inject(LocaleService);
  nameUpper = signal('sebastián');
  nameLower = signal('SEBASTIÁN');
  fullName = signal('seBasTián NuÑeZ');

  date = signal(new Date())

  tickInterval = effect((onCleanup)=>{
    const interval = setInterval(()=>{
      this.date.set(new Date())
    }, 1000)
    onCleanup(()=>{
      clearInterval(interval)
    })
  })


  changeLocal(locale: availableLocale){
    this.localService.changeLocale(locale);
  }
}
