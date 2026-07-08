import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { register } from 'swiper/element/bundle';
import 'swiper/css';

import AOS from 'aos';
AOS.init({
  duration: 1000,
  once: true
});

register();

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));