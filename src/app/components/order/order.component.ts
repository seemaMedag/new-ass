import { Component } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-order',
  templateUrl: './order.component.html',
    imports: [FormsModule,CommonModule,HttpClientModule],

  styleUrls: ['./order.component.css']
})
export class OrderComponent {
  order = { userId: '', productIds: '', totalAmount: 0 };

  constructor(private http: HttpClient) {}

  createOrder() {
    const orderData = {
      ...this.order,
      productIds: this.order.productIds.split(',').map(id => id.trim())  // Convert to array
    };
    this.http.post('http://localhost:3000/api/orders', orderData).subscribe(
      () => alert('Order created'),
      error => alert('Order failed: ' + error.message)
    );
  }
}