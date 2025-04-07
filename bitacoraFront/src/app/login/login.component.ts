import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent implements OnInit {
  loginForm: FormGroup;
  loading: boolean = false;
  errorMessage: string = '';
  successMessage: string = '';
  barcos: string[] = [];
  userRole: string = '';

  constructor(
    private fb: FormBuilder, 
    private http: HttpClient, 
    private router: Router,
    private authService: AuthService
  ) {
    console.log('LoginComponent is loaded');
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(4)]],
      barco: ['', [Validators.required]],
    });
  }

  ngOnInit(): void {
    localStorage.clear();
    this.http.get<{ success: boolean; data: string[] }>('/api/barcos').subscribe(
      (response) => {
        this.barcos = response.data;
      },
      (error) => {
        console.error('Failed to fetch active barcos:', error);
        this.errorMessage = 'Failed to load active barcos. Please try again later.';
      }
    );
  }

  onLogin(): void {
    console.log('LoginComponent: onLogin() triggered');
    if (this.loginForm.invalid) {
      alert('Please fill in the fields correctly.');
      return;
    }
    const payload = this.loginForm.value;
    this.loading = true;
    this.http.get('/sanctum/csrf-cookie', { withCredentials: true }).subscribe(() => {
      this.http.post<LoginResponse>('/api/login', payload, { withCredentials: true }).subscribe(
        (response) => {
          this.loading = false;
          alert(response.message);
          localStorage.setItem('email', response.email);
          localStorage.setItem('rol', response.rol);
          this.http.get<{ id_barco: number }>(`/api/barcos/${this.loginForm.value.barco}`).subscribe(
            (barcoResponse) => {
              const barcoId = barcoResponse.id_barco;
              this.authService.setUserBarcoId(barcoId);
              localStorage.setItem('id_barco', barcoId.toString());
              this.router.navigate([`/bitacora/${barcoId}`]);
            },
            (error) => {
              alert('Failed to fetch barco ID.');
              console.error('Barco ID fetch error:', error);
            }
          );
        },
        (error) => {
          this.loading = false;
          alert('Login failed. Please try again.');
          console.error('Login error:', error);
        }
      );
    }, (error) => {
      this.loading = false;
      alert('Failed to fetch CSRF token.');
      console.error('CSRF fetch error:', error);
    });
  }
  
}

interface LoginResponse {
  message: string;
  email: string;
  rol: string;
}
