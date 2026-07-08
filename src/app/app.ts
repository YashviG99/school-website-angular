import { Component, signal } from '@angular/core';

import { Navbar} from './components/navbar/navbar';
import { Hero } from './components/hero/hero';
import { About } from './components/about/about';
import { Principal } from './components/principal/principal';
import { Stats } from './components/stats/stats';
import { Facilities } from './components/facilities/facilities';
import { Gallery} from './components/gallery/gallery';
import { Footer} from './components/footer/footer';


@Component({
  selector: 'app-root',
  imports: [
    Navbar,
    Hero,
    About,
    Principal,
    Stats,
    Facilities,
    Gallery,
    Footer
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('school-website');
}