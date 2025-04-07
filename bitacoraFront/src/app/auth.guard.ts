import { Injectable } from '@angular/core';
import { CanActivate, Router, ActivatedRouteSnapshot } from '@angular/router';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard implements CanActivate {
  constructor(private authService: AuthService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    const currentBarcoId = parseInt(route.params['id'], 10); 
    const storedBarcoId = parseInt(localStorage.getItem('id_barco') || '0', 10); 
    const isLoggedIn = this.authService.isLoggedIn(); 

    if (isLoggedIn && currentBarcoId === storedBarcoId) {
      return true; 
    }

    if (isLoggedIn && currentBarcoId !== storedBarcoId) {
      alert('No se permite cambiar manualmente entre Barcos.');
      this.router.navigate(['/login']);
      return false; 
    }

    this.router.navigate(['/login']);
    return false;
  }
}


