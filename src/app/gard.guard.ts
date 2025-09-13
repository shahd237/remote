import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { DataService } from './data.service';

export const gardGuard: CanActivateFn = (route, state) => {
  let dataservice=inject(DataService);
  let router=inject(Router)
  if(dataservice.islogined.getValue()==true){
    return true
  }else{
    router.navigate(['/login'])
    return false;
  }

};
