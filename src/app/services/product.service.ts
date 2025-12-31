import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Product {
  _id?: string;
  name: string;
  price: number;
  description: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
   url="http://localhost:3000/api/products";

  constructor(private http:HttpClient){}
  get(){ return this.http.get<any[]>(this.url); }
  add(data:any){ return this.http.post(this.url,data); }
  delete(id:string){ return this.http.delete(`${this.url}/${id}`); }

  
}