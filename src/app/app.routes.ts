import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Constact } from './pages/constact/constact';
import { Products } from './pages/products/products';

export const routes: Routes = [
    /*definimos ruta raiz para defecto en el proyecyo*/
    {path:"",component:Home},
    {path:"home",component:Home},
    {path:"about", component:About},
    {path:"constact",component:Constact},
    {path:"products",component:Products},
]; 

