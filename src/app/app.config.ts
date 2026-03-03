import { ApplicationConfig, LOCALE_ID, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { registerLocaleData } from '@angular/common';
import { routes } from './app.routes';
import localEs from '@angular/common/locales/es-GT'
import localEn from '@angular/common/locales/en'
import localFr from '@angular/common/locales/fr'

import { LocaleService } from './services/locale-service';




registerLocaleData(localEs, 'es')
registerLocaleData(localEn, 'en')
registerLocaleData(localFr, 'fr')



export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    {
      provide: LOCALE_ID,
      deps: [LocaleService],
      useFactory: (localeService: LocaleService) => localeService.getLocale
    }
  ]
};
