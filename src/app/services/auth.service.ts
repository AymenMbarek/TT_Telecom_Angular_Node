import {Injectable} from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) { }

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({Authorization: `Bearer ${token}`});
  }

  login(email: string, password: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, { email, password });
  }
  
  

  register(email: string, password: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, {email, password});
  }

  saveToken(token: string) {
    localStorage.setItem('token', token);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  isLoggedIn(): boolean {
    return this.getToken() !== null;
  }

  logout() {
    localStorage.removeItem('token');
  }

  getUserData(): Observable<any> {
    return this.http.get(`${this.apiUrl}/me`, {headers: this.getAuthHeaders()});
  }

  updateUserData(userData: any) {
    const token = localStorage.getItem('token'); // Récupérer le token
    console.log('🔑 Token envoyé dans la requête PUT:', token);
  
    return this.http.put('http://localhost:3000/update', userData, {
      headers: {
        Authorization: `Bearer ${token}` // ✅ Ajout du token
      }
    });
  }
  
  

  changePassword(oldPassword: string, newPassword: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/change-password`, {oldPassword, newPassword}, {headers: this.getAuthHeaders()});
  }
}
