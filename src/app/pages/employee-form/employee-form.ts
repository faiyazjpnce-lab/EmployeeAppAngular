import { Component, inject, OnInit, signal } from '@angular/core';
import { Master } from '../../services/master';
import { DesignationListModel } from '../../models/Department.model';
import { EmployeeModel } from '../../models/Employee.Model';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../../services/employee-service';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-employee-form',
  imports: [FormsModule, AsyncPipe],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.css',
})
export class EmployeeForm {

newEmployeeObj: EmployeeModel = new EmployeeModel();
 employeeService = inject(EmployeeService)
 masterService = inject(Master);
 $designationList : Observable<DesignationListModel[]> = new Observable<DesignationListModel[]>();
 activatedRoute = inject(ActivatedRoute);

constructor(){
  this.activatedRoute.params.subscribe((res:any)=>{
    debugger;
    if(res.id != 0)
      this.newEmployeeObj.employeeId = res.id;
    this.getEmpById();
  })
      this.$designationList = this.masterService.getAllDesignations();
    }

 getEmpById(){
  this.employeeService.getEmployeeById(this.newEmployeeObj.employeeId).subscribe({
    next:(result)=>{
      debugger
      this.newEmployeeObj = result;
      debugger
    }
  })
 }

  onSaveEmployee() {
    debugger
    this.employeeService.saveEmployee(this.newEmployeeObj).subscribe({
      next: (result: any) => {
        debugger
        alert('Employee added successfully')
        this.newEmployeeObj  = new EmployeeModel();
      },
      error: (error) => {
        debugger
      }
    })
  }
  

onReset(){
  this.newEmployeeObj  = new EmployeeModel();
}

onUpdateEmployee(){
   debugger
    this.employeeService.updateEmployee( this.newEmployeeObj.employeeId, this.newEmployeeObj,).subscribe({
      next: (result: any) => {
        debugger
        alert('Employee updated successfully')
        //this.getAllDesignations();
      },
      error: (error) => {
        debugger
      }
    })
}

}
