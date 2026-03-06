import { NgClass, NgIf, NgStyle } from '@angular/common';
import { booleanAttribute, Component, inject } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { EmployeeModel } from '../../models/Employee.Model';

@Component({
  selector: 'app-header',
  imports: [RouterOutlet,NgIf,NgClass,NgStyle,RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
isCollapsed = false;
router = inject(Router);
loggedEmpData : EmployeeModel = new EmployeeModel();
showField: boolean = false;
hideField:boolean = false;
constructor(){
  const localData = localStorage.getItem('empLoginUser');
  
  if(localData != null)
  this.loggedEmpData = JSON.parse(localData);


  if(this.loggedEmpData.role == "Employee")
  {
   this.hideField = true;
   this.showField = false;
  }
  else{
    this.hideField = false;
    this.showField = true;
  }

}
  toggleSidebar() {
    this.isCollapsed = !this.isCollapsed;
  }

  onLogOut(){
    
        localStorage.removeItem('empLoginUser');
        this.router.navigateByUrl("/login");
  }

}
