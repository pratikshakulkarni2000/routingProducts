import { Injectable } from '@angular/core';
import { Iproduct } from '../models/products';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {


productsArr: Array<Iproduct> = [
  {
    pname: 'Samsung M31',
    pid: '123',
    pstatus: 'In-Progress',
    canReturn: 1
  },
  {
    pname: 'Samsung TV',
    pid: '124',
    pstatus: 'Dispatched',
    canReturn: 1
  },
  {
    pname: 'Iphone 15',
    pid: '125',
    pstatus: 'Delivered',
    canReturn: 0
  },
  {
    pname: 'Dell Laptop',
    pid: '126',
    pstatus: 'In-Progress',
    canReturn: 1
  },
  {
    pname: 'Sony Headphones',
    pid: '127',
    pstatus: 'Dispatched',
    canReturn: 1
  },
  {
    pname: 'HP Printer',
    pid: '128',
    pstatus: 'Delivered',
    canReturn: 0
  }
];

  fetchProducts() : Observable<Iproduct[]> {
    return of(this.productsArr)
  }

  constructor() { }

  fetchProductById(id : string) : Observable<Iproduct>{
    let product : Iproduct = this.productsArr.find(p => p.pid === id)!
       return of(product)
  }

  createProduct(product : Iproduct) : Observable<Iproduct>{
    this.productsArr.unshift(product)
    return of (product)
  }

  updateProduct(updatePro : Iproduct) : Observable<Iproduct>{
    let getIndex = this.productsArr.findIndex(up => up.pid === updatePro.pid)
    this.productsArr[getIndex] = updatePro

    return of(updatePro)
  }

  removeProduct(id : string) : Observable<Iproduct> {
    let getIndex = this.productsArr.findIndex(r => r.pid === id)
    let removePro = this.productsArr.splice(getIndex,1)
    return of(removePro[0])
  }

}
