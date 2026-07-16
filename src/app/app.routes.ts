import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        redirectTo: '/home',
        pathMatch: 'full'
    },
    {
        path: 'home',
        loadComponent: () => import('./features/home/home').then((m) => m.Home)
    },
    {
        path: 'observables',
        loadChildren: () => import('./features/observables/observables.routes').then((m) => m.routes)
    },
    {
        path: 'playground',
        loadChildren: () => import('./features/playground/playground.routes').then((m) => m.routes)
    }
];
