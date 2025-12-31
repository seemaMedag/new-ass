import { Component, OnInit } from '@angular/core';
import { Product, ProductService } from '../services/product.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-product-list',
  imports: [FormsModule,CommonModule,HttpClientModule],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent implements OnInit {
 products:any=[];
  model:any={};

  constructor(private service:ProductService){}
  
  ngOnInit(){ this.load(); }

  load(){
    this.service.get().subscribe(res=> this.products=res);
  }

  save(){
    this.service.add(this.model).subscribe(()=> this.load());
    this.model={};
  }

  delete(id:string){
    this.service.delete(id).subscribe(()=> this.load());
  }

  edit(p:any){
    this.model=p;
  }
}