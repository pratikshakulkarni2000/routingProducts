import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { Iproduct } from 'src/app/shared/models/products';
import { ProductsService } from 'src/app/shared/service/products.service';
import { GetConfirmComponent } from '../../get-confirm/get-confirm.component';
import { filter, switchMap } from 'rxjs';
import { SnackbarService } from 'src/app/shared/service/snackbar.service';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss']
})
export class ProductCardComponent implements OnInit {

  productId !: string
  productObj !: Iproduct

  constructor(
    private _routes : ActivatedRoute,
    private _productService : ProductsService,
    private _matDialog : MatDialog,
    private _snackbar : SnackbarService,
    private _router : Router
  ) { }

  ngOnInit(): void {

    // this._routes.params.subscribe((params : Params) => {
    //   this.productId = params['productId']
    //     this._productService.fetchProductById(this.productId).subscribe({
    //       next : data => {
    //         this.productObj = data
    //       },
    //       error : err => {
    //         console.log(err)
    //       }
    //     })
    // })

   this.productId =  this._routes.snapshot.params['productId']
   console.log(this.productId);
   
  this._productService.fetchProductById(this.productId)
    .subscribe({
      next : data => {
        this.productObj = data
      },
      error : err => {
        console.log(err)
      }
    })
  }


  onRemove(){
    let matConfig = new MatDialogConfig()
    matConfig.data = `Are you sure to remove this product with id <strong>${this.productObj.pid}</strong>`
    matConfig.width = "500px"

    let matRef = this._matDialog.open(GetConfirmComponent,matConfig)
    matRef.afterClosed().pipe(
      filter(res => res),
      switchMap(() => {
        return this._productService.removeProduct(this.productId)
      })
    )
    .subscribe({
      next : data => {
        this._snackbar.opensnackbar(`The product with id ${this.productId} is removed successfully!!!`)
        this._router.navigate(['products'])
      }
    })
  }


  redirectForEdit(){
    this._router.navigate(['edit'], {
      relativeTo : this._routes,
      queryParamsHandling : "preserve"
    })
  }

}
