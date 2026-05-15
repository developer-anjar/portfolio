import { AfterViewInit, Component, OnInit, OnDestroy, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Navbar } from "./component/navbar/navbar";
import { RouterModule } from '@angular/router';
import { Footer } from "./component/footer/footer";
import { Hero } from './component/hero/hero';
import { About } from './component/about/about';
import { Skills } from './component/skills/skills';
import { Projects } from './component/projects/projects';
import { Contact } from './component/contact/contact';

declare global {
  function particlesJS(elementId: string, config: any): void;
  var AOS: any;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [CommonModule, Navbar, Hero, About, Skills, Projects, Contact, RouterModule, Footer]
})
export class App implements OnInit {

  ngOnInit(): void {
    AOS.init({
      duration: 1000,
      once: false
    });
  }

}