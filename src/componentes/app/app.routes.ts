import { Routes } from '@angular/router';
import { Inicio } from '../inicio/inicio';
import { Login } from '../login/login';
import { Registro } from '../registro/registro';
import { Eventos } from '../eventos/eventos';


export const routes: Routes = [
   { path: '', component: Inicio},
   { path: 'login', component: Login },
   { path: 'registro', component: Registro },
   { path: 'eventos', component: Eventos},
   { path: "**", pathMatch: "full", redirectTo: "" }
];
