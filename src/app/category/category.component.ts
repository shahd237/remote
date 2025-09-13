import { CommonModule } from '@angular/common';
import { DataService } from './../data.service';
import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-category',
  standalone: true,
  imports: [CommonModule,RouterLink,RouterLinkActive],
  templateUrl: './category.component.html',
  styleUrl: './category.component.css',

})

export class CategoryComponent implements OnInit
{
  
  constructor(private _DataService:DataService){
  
  }
  imgSrc:string="https://cdn.dummyjson.com/product-images/fragrances/chanel-coco-noir-eau-de/3.webp" // Property binding



  catergories:any;  // Catergories Public Attrabuit
  ngOnInit():void{
    this._DataService.getCategory().subscribe((x)=>{
      //console.log(x)
      this.catergories=x;  // X Local Attrabuit
    })
  }

}
