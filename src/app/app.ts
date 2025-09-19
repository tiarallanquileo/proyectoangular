import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Aside } from './componentes/aside/aside';
import { Navegacion } from './componentes/navegacion/navegacion';
import { Footer } from './componentes/footer/footer';
import { Main } from './componentes/main/main';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Navegacion,Aside,Footer,Main],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('proyectodeprueba');
}
