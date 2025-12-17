import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/dashboard',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () => import('./components/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'register',
    loadComponent: () => import('./components/register/register.component').then(m => m.RegisterComponent)
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent),
    canActivate: [authGuard]
  },
  {
    path: 'workouts',
    loadComponent: () => import('./components/workout-list/workout-list.component').then(m => m.WorkoutListComponent),
    canActivate: [authGuard]
  },
  {
    path: 'workouts/:id',
    loadComponent: () => import('./components/workout-detail/workout-detail.component').then(m => m.WorkoutDetailComponent),
    canActivate: [authGuard]
  },
  {
    path: 'log',
    loadComponent: () => import('./components/workout-log/workout-log.component').then(m => m.WorkoutLogComponent),
    canActivate: [authGuard]
  },
  {
    path: 'statistics',
    loadComponent: () => import('./components/statistics/statistics.component').then(m => m.StatisticsComponent),
    canActivate: [authGuard]
  },
  {
    path: 'recommendations',
    loadComponent: () => import('./components/recommendations/recommendations.component').then(m => m.RecommendationsComponent),
    canActivate: [authGuard]
  },
  {
    path: 'profile',
    loadComponent: () => import('./components/profile/profile.component').then(m => m.ProfileComponent),
    canActivate: [authGuard]
  }
];
