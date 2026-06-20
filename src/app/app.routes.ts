import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard'; // 1. Import the component
import { Home } from './home/home';
import { Services } from './services/services';
import { Login } from './login/login';

export const routes: Routes = [
  {path:'',redirectTo:'login', pathMatch: 'full'},
     { path: 'login', component: Login },
   {  path: 'home',  component: Home},
      { path: 'dashboard', component: Dashboard },
   { path: 'services',  component: Services}
];