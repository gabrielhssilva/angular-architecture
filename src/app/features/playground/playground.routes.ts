import { Routes } from "@angular/router";


export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./playground').then((m) => m.Playground)
    }
]