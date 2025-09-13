import { CommonModule } from '@angular/common';
import { DataService } from '../data.service';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-singleproduct',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './single.component.html',
  styleUrl: './single.component.css'
})
export class SingleproductComponent implements 
OnInit {
  constructor(private _ActivatedRoute:ActivatedRoute, private _DataService:DataService){

  }
  id:any;
  singleproduct:any;
  amount:any;
  ngOnInit(): void {
    this.id=this._ActivatedRoute.snapshot.params['id']
    this._DataService.getsingleproduct(this.id).subscribe((x)=>{
      this.singleproduct=x;
    })
  }

  addproduct(product:any,amount:number){
    this._DataService.addtocart(product,amount)
  }
  removeproduct(product:any,amount:number){
    this._DataService.removetocart(product,amount)
  }

}
