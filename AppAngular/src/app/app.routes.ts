import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { New } from './pages/new/new';

export const routes: Routes = [
  { path: 'home', component: HomeComponent },
  { path: 'new', component: New },
  { path: '', redirectTo: 'home', pathMatch: 'full' }, // Redirección automática
  { path: '**', redirectTo: 'home' }
];