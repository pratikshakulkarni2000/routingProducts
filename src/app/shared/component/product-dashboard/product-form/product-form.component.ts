import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Iproduct } from 'src/app/shared/models/products';
import { ProductsService } from 'src/app/shared/service/products.service';
import { SnackbarService } from 'src/app/shared/service/snackbar.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit {

  productForm !: FormGroup

  isInEditMode : boolean = false
  productId !: string
  isProductCanReturn  : boolean = false
  
  constructor(
    private _routes : ActivatedRoute,
    private _prodService : ProductsService,
    private _snackbar : SnackbarService,
    private _router : Router
  ) { }

  ngOnInit(): void {
    this.createProductForm()
    this.setEditMode()
  }

  setEditMode(){
      this.productId =  this._routes.snapshot.params['productId']
      if(this.productId){
        this.isInEditMode = true
        this._prodService.fetchProductById(this.productId)
          .subscribe({
            next :  data => {
              this.productForm.patchValue(data)
              let canReturn = this._routes.snapshot.queryParams['cr']
             if(canReturn == 0){
              this.productForm.disable()
              this.isProductCanReturn = true
             }
            },
            error : err => {
              console.log(err)
            }
          })

      }else{
        this.isInEditMode = false
      }
  }

  onProdAdd(){
    if(this.productForm.valid){
      let productObj : Iproduct = {
        ...this.productForm.value,
        pid : Date.now().toString()
      }
      console.log(productObj);
      
      this._prodService.createProduct(productObj).subscribe({
        next : data => {
          console.log(data);
          
          this._snackbar.opensnackbar(`Product with id ${data.pid} is added successfully!!!`)
          this.productForm.reset()
          
          this._router.navigate(['products'])
        },
        error : err => {
          console.log(err)
        }
      })
    }
  }

  onUpdate(){
    if(this.productForm.valid){
      let updated_obj : Iproduct = {
        ...this.productForm.value,
        pid : this.productId
      }
      console.log(updated_obj);
      
      this._prodService.updateProduct(updated_obj).subscribe({
        next : data => {
          this._snackbar.opensnackbar(`Above product is updated successfully!!!`)
          
          this._router.navigate(['products'])
          this.productForm.reset()
        },
        error : err => {
          console.log(err)
        }
      })
    }
  }


  createProductForm () {
    this.productForm = new FormGroup ({
      pname : new FormControl(null,[Validators.required]),
      pstatus : new FormControl('In-Progress'),
      canReturn : new FormControl(true)
    })
  }


}
