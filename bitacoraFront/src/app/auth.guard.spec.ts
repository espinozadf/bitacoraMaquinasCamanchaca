import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { AuthGuard } from './auth.guard';
import { AuthService } from './auth.service';
import { ActivatedRouteSnapshot } from '@angular/router';

describe('AuthGuard', () => {
  let guard: AuthGuard;
  let authService: Partial<AuthService>;
  let router: Partial<Router>;

  beforeEach(() => {
    authService = {
      isLoggedIn: jasmine.createSpy('isLoggedIn').and.returnValue(true), 
    };

    router = {
      navigate: jasmine.createSpy('navigate'), 
    };

    TestBed.configureTestingModule({
      providers: [
        AuthGuard,
        { provide: AuthService, useValue: authService },
        { provide: Router, useValue: router },
      ],
    });

    guard = TestBed.inject(AuthGuard);
  });

  it('should allow navigation when user is logged in', () => {
    const mockRoute = {} as ActivatedRouteSnapshot;
    (authService.isLoggedIn as jasmine.Spy).and.returnValue(true); 
    const result = guard.canActivate(mockRoute); 
    expect(result).toBe(true); 
    expect(router.navigate).not.toHaveBeenCalled(); 
  });

  it('should redirect to login when user is not logged in', () => {
    const mockRoute = {} as ActivatedRouteSnapshot; 
    (authService.isLoggedIn as jasmine.Spy).and.returnValue(false); 
    const result = guard.canActivate(mockRoute); 
    expect(result).toBe(false); 
    expect(router.navigate).toHaveBeenCalledWith(['/login']); 
  });
});


