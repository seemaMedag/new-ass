import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = 'http://localhost:3000/api/auth';

  constructor(private http: HttpClient) {}

  register(data:any){ return this.http.post(this.apiUrl+"/register",data); }
  login(data: any){
  return this.http.post<{ token: string }>('http://localhost:3000/api/auth/login', data);
}

}