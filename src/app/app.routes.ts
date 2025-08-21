import { Routes } from '@angular/router';
import { Home } from './pages/home/home';

// Rota padrão redireciona para home
export const routes: Routes = [
    {
        path: "",
        pathMatch: 'full',
        loadComponent: () => import('./pages/home/home').then(c => Home)
    }
];