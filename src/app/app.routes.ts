import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';

export const routes: Routes = [
  { path: '', component: Home, title: 'PSN Store' },
  { path: 'sobre', component: About, title: 'Sobre | PSN Store' },
  { path: '**', redirectTo: '' },
];
