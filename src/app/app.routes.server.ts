import { RenderMode } from '@angular/ssr';
import { ProductListComponent } from './product-list/product-list.component';
import { WeatherComponent } from './components/weather/weather.component';
import { OrderComponent } from './components/order/order.component';
import { AuthComponent } from './components/auth/auth.component';
import { ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
     { path: '**', renderMode: RenderMode.Prerender }

];
