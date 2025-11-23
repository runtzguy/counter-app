import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'todo',
        // component: Todo
        loadComponent: () => import('./components/todo/todo').then(m => m.Todo)
    },
    {
        path: '',
        // component: Home
        loadComponent: () => import('./components/home/home').then(m => m.Home) // m stands for module. This line is something to rmb
    }
];
