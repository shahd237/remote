import { CommonModule } from '@angular/common';
import { DataService } from './../data.service';
import { Component, OnInit } from '@angular/core';
import { Route, Router, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink,RouterLinkActive,CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})

export class NavbarComponent implements OnInit {
  logined:any
 constructor(private _DataService:DataService,private _Router:Router){}
 logout(){
  this._DataService.islogined.next(false)
  this._Router.navigate(['/login'])
 }
 cartcount:number=0
 ngOnInit(): void {
   this._DataService.islogined.subscribe((x)=>{
    console.log(x)
    this.logined=x;
   })
   this._DataService.cartcountprivate.subscribe((x)=>{
    this.cartcount=x
   })
    
 }
 
  
 
}
