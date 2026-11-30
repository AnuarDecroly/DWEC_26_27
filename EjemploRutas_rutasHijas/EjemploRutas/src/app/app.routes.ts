import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Page404 } from './pages/page404/page404';
import { Contacto } from './pages/contacto/contacto';
import { ServiciosProfesionales } from './pages/servicios-profesionales/servicios-profesionales';
import { ServiciosProfesionalesView } from './pages/servicios-profesionales-view/servicios-profesionales-view';
import { Dashboard } from './pages/dashboard/dashboard';

export const routes: Routes = [
    { path: '', pathMatch: 'full', redirectTo: 'home' },
    { path: 'home', component: Home },
    {
        path: 'dashboard', component: Dashboard, children: [
            { path: 'servicios-profesionales', component: ServiciosProfesionales },
            {
                path: 'servicios-profesionales/:url', component: ServiciosProfesionalesView
            },
        ]
    },
    { path: 'contacto', component: Contacto },
    //Siempre lo ultimo del array
    // { path: '**', redirectTo: 'home' }
    { path: '**', component: Page404 }


];
