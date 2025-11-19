import { Routes } from '@angular/router';
import {RegisterComponent} from './pages/register/register.component';
import { LoginComponent } from './pages/login/login.component';
import {AppComponent} from './app.component';
import { EtudiantsListComponent } from './pages/etudiants-list/etudiants-list.component';
import { EtudiantsFormComponent } from './pages/etudiants-form/etudiants-form.component';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'etudiants', pathMatch: 'full' },
  { path: 'register', component: RegisterComponent },
  { path: 'login', component: LoginComponent },

  { 
    path: 'etudiants', 
    canActivate: [authGuard],
    children: [
      { path: '', component: EtudiantsListComponent },
      { path: 'new', component: EtudiantsFormComponent },
      { path: ':id', component: EtudiantsFormComponent }
    ]
  },

  { path: '**', redirectTo: 'etudiants' }
];