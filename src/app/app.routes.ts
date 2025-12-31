import { Routes } from '@angular/router';
import { AuthComponent } from './components/auth/auth.component';
import { OrderComponent } from './components/order/order.component';
import { WeatherComponent } from './components/weather/weather.component';
import { ProductListComponent } from './product-list/product-list.component';

export const routes: Routes = [
     { path: '', redirectTo: 'products', pathMatch: 'full' },
  { path: 'products', component: ProductListComponent },
  { path: 'auth', component: AuthComponent },
  { path: 'orders', component: OrderComponent },
  { path: 'weather', component: WeatherComponent },
  // { path: '**', redirectTo: 'products' }  
];
