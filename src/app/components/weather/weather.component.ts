import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-weather',
    imports: [FormsModule,CommonModule,HttpClientModule],

  templateUrl: './weather.component.html',
  styleUrl: './weather.component.css'
})
export class WeatherComponent {
  weather: any;

  constructor(private http: HttpClient) {}

 fetchWeather() {
    this.http.get('http://localhost:3000/api/weather').subscribe(
      (data: any) => {
        this.weather = data;
        console.log("Weather Received:", data);
      },
      error => alert('Weather fetch failed: ' + error.message)
    );
  }
}

