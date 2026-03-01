import { Component, OnInit } from '@angular/core';
import { Iproduct } from '../../models/products';
import { ProductsService } from '../../service/products.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-product-dashboard',
  templateUrl: './product-dashboard.component.html',
  styleUrls: ['./product-dashboard.component.scss']
})
export class ProductDashboardComponent implements OnInit {

  productsArr : Array<Iproduct> = []

  constructor(
    private _prodService : ProductsService,
    private _router : Router,
    private _routes : ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.fetchedData()
  }

  trackById(index : number,prod : Iproduct){
    return prod.pid
  }

  fetchedData(){
    this._prodService.fetchProducts().subscribe({ 

      next : data => {
        console.log(data);
        this.productsArr = data
      },
      error : err => {
        console.log(err);        
      }
    })
  }


  navigateToProduct(product : Iproduct){
    this._router.navigate([product.pid],{
      relativeTo : this._routes,

      queryParams : {
        cr : product.canReturn
      }
    })
  }

}
