import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// Importa tus componentes nuevos aquí
import { Header } from './layout/header/header';
import { Footer } from './layout/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  // ¡MUY IMPORTANTE!: Agrégalos a la lista de imports
  imports: [RouterOutlet, Header, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'AppAngular';
}