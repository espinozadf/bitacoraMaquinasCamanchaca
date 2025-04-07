import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root', 
})
export class AuthService {
    
    constructor() {}

    private idBarco: number | null = null;
    
    setUserBarcoId(idBarco: number): void {
        this.idBarco = idBarco;
    }

    getUserBarcoId(): number | null {
        return this.idBarco;
    }

    isLoggedIn(): boolean {
        const email = localStorage.getItem('email');
        const rol = localStorage.getItem('rol');
        return !!email && !!rol;
    }

    getUserRole(): string | null {
        return localStorage.getItem('rol');
    }

    login(token: string): void {
        localStorage.setItem('authToken', token);
    }
    
    logout(): void {
        localStorage.clear(); 
    }

}