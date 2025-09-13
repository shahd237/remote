import { routes } from './../app.routes';
import { Router, Routes } from '@angular/router';
import { DataService } from './../data.service';
import { CommonModule, formatDate } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormControlName, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  constructor(private _DataService:DataService,private _Routes:Router){}
   resigterData=new FormGroup({
    firstname:new FormControl(null,[Validators.minLength(3),Validators.maxLength(10),Validators.pattern(/^[A-Z]/)]),
    lastname:new FormControl(null,[Validators.minLength(3),Validators.maxLength(10),Validators.pattern(/^[A-Z]/)]),
    age:new FormControl(),
    email:new FormControl(),
    password:new FormControl(null,[Validators.minLength(5),Validators.pattern(/^[a-b]/)])

  })
  register(x:any){
    // console.log(x.value)
    // this._DataService.register(x.value).subscribe((x)=>{
    //   console.log(x)
      this._Routes.navigate(['/login'])
    }
    
}

