import { Routes } from '@angular/router';
import { Pag1Component } from './paginas/pag1/pag1.component';
import { Pag2Component } from './paginas/pag2/pag2.component';
import { Pag0Component } from './paginas/pag0/pag0.component';
import { rotaGuard } from './guards/rota.guard';

export const routes: Routes = [
  { path: 'pag1', component: Pag1Component },
  { path: 'pag2', component: Pag2Component, canActivate: [rotaGuard] },
  { path: '', redirectTo: 'pag1', pathMatch: 'full' },
  { path: '**', component: Pag0Component },
];
