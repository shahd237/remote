import { LoginComponent } from './login/login.component';
import { SingleproductComponent } from './singleproduct/single.component';
import { CategoryComponent } from './category/category.component';
import { HomeComponent } from './home/home.component';
import { Routes } from '@angular/router';
import { ProductsComponent } from './products/products.component';
import { RegisterComponent } from './register/register.component';
import { gardGuard } from './gard.guard';
import { PayComponent } from './pay/pay.component';



export const routes: Routes = [
    {path:'',redirectTo:'login',pathMatch:'full'},
    {path:'home',component:HomeComponent,canActivate:[gardGuard]},
    {path:'category',component:CategoryComponent,canActivate:[gardGuard]},
    {path:'products/:category',component:ProductsComponent,canActivate:[gardGuard]},
    {path:'singleproduct/:id',component:SingleproductComponent,canActivate:[gardGuard]},
    {path:'Register',component:RegisterComponent},
    {path:'login',component:LoginComponent},
    {path:'pay',component:PayComponent,canActivate:[gardGuard]},
    {path:'**',component:CategoryComponent},
    
   
];
