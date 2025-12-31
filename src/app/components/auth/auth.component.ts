import { Component } from '@angular/core';
import { AuthService } from '../../auth.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-auth',
    imports: [FormsModule,CommonModule,HttpClientModule],

  templateUrl: './auth.component.html',
  styleUrl: './auth.component.css'
})
export class AuthComponent {

  credentials = { username: '', password: '' };

  constructor(private authService: AuthService) {}

  onLogin() {
    this.authService.login(this.credentials).subscribe(
      response => {
        localStorage.setItem('token', response.token);  // Store JWT token
        alert('Login successful');
      },
      error => alert('Login failed: ' + error.message)
    );
  }

  onRegister() {
    this.authService.register(this.credentials).subscribe(
      () => alert('Registration successful'),
      error => alert('Registration failed: ' + error.message)
    );
  }
}

