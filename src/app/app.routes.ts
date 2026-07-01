import { Routes } from '@angular/router';

import { LoginComponent } from './features/auth/login/login';
import { RegisterComponent } from './features/auth/register/register';

import { DashboardLayoutComponent } from './layout/dashboard-layout/dashboard-layout';

import { DashboardComponent } from './features/dashboard/dashboard';
import { StudentListComponent } from './features/students/student-list/student-list';
import { StudentDetailsComponent } from './features/students/student-details/student-details';

import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [

  // LOGIN
  {
    path: '',
    component: LoginComponent
  },

  // REGISTER
  {
    path: 'register',
    component: RegisterComponent
  },

  // MAIN APP LAYOUT (IMPORTANT PART)
  {
    path: '',
    component: DashboardLayoutComponent,
    canActivate: [authGuard],
    children: [

      {
        path: 'dashboard',
        component: DashboardComponent
      },

      {
        path: 'students',
        component: StudentListComponent
      },

      {
        path: 'students/:id',
        component: StudentDetailsComponent
      }

    ]
  },

  {
    path: '**',
    redirectTo: ''
  }

];