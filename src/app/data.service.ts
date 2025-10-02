import { Injectable } from '@angular/core';
import{HttpClient} from '@angular/common/http'
import { BehaviorSubject, count, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataService {

  constructor(private _HttpClient:HttpClient){
    if(this.getfromlocal()!=null){
      this.cartcountprivate.next(this.getfromlocal())
    }
  }
  getCategory():Observable<any>{
    let res=this._HttpClient.get('https://dummyjson.com/products/category-list');
    return res;
  }

  getAllproducts(kalma:any):Observable<any>{
    let res=this._HttpClient.get(`https://dummyjson.com/products/category/${kalma}`);
    return res;
  }


 getsingleproduct(id:any):Observable<any>{
  let res=this._HttpClient.get(`https://dummyjson.com/products/${id}`)
  return res;
 }

 
 register(data:any):Observable<any>{
  let res=this._HttpClient.post('https://dummyjson.com/user/login',data)
  return res;
 }
 islogined=new BehaviorSubject(false);
 login(data:any):Observable<any>{
  let res=this._HttpClient.post('https://dummyjson.com/user/login',data);
  return res;
 }



   /// Carts
  public cartcountprivate=new BehaviorSubject<number>(this.getfromlocal())
  // cartcountpublic= this.cartcountprivate.asObservable()
  
  addtocart(product:any,amount:number){
    // this.cartcountprivate.next(this.cartcountprivate.value+amount)
    // this.settolocal(this.cartcountprivate.value+amount)
    this.cartcountprivate.next(this.cartcountprivate.value+amount)
  }

  removetocart(product:any,amount:number){
    // this.cartcountprivate.next(this.cartcountprivate.value-amount)
    // this.settolocal(this.cartcountprivate.value-amount)
    this.cartcountprivate.next(this.cartcountprivate.value-amount)
  }

  settolocal(count:any):any{
    localStorage.setItem('count',count)
  }
  getfromlocal():any{
    let savecount=localStorage.getItem("count")
    return savecount?JSON.parse(savecount):0
  }
 


}