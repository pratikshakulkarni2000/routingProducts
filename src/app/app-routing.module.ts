import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProductDashboardComponent } from './shared/component/product-dashboard/product-dashboard.component';
import { ProductFormComponent } from './shared/component/product-dashboard/product-form/product-form.component';
import { ProductCardComponent } from './shared/component/product-dashboard/product-card/product-card.component';

const routes: Routes = [
  {
    path : 'products',
    component : ProductDashboardComponent
  },
  {
    path : '',
    redirectTo : 'products',
    pathMatch : 'full'
  },
  {
    path : 'products/addProduct',
    component : ProductFormComponent
  }, 
  {
    path : 'products/:productId',
    component : ProductCardComponent
  },
  {
    path : 'products/:productId/edit',
    component : ProductFormComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
