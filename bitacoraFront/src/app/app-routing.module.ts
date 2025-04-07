import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BitacoracrudComponent } from './bitacoracrud/bitacoracrud.component';
import { LoginComponent } from './login/login.component';
import { AuthGuard } from './auth.guard';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'bitacora/:id', component: BitacoracrudComponent, canActivate: [AuthGuard] }, 
  { path: '**', redirectTo: '/login' }, 
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}