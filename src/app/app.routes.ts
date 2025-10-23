import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AcercadeComponent } from './pages/acercade/acercade.component';
import { ProductosComponent } from './pages/productos/productos.component';



export const routes: Routes = [
    {
      path: '',
      component: HomeComponent,
    },



    {
      path: 'home',
      component: HomeComponent,
    },

    {
      path: 'acerca',
      component: AcercadeComponent,
    },

    {
      path: 'productos',
      component: ProductosComponent,
    },

    
      

  ];