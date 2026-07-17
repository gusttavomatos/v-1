
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
@Injectable({ providedIn: 'root' })
export class AuthService {
private apiUrl = 'http://localhost:3000/auth';
constructor(private http: HttpClient) {}
login(dados: any) {
return this.http.post<any>(`${this.apiUrl}/login`, dados);
}
salvarToken(token: string) {
  localStorage.setItem('token', token);
  }
  obterToken() {
  return localStorage.getItem('token');
  }
  logout() {
  localStorage.removeItem('token');
  }
  }
