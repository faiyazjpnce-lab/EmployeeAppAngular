import { Component, inject, OnInit, signal } from '@angular/core';
import { Master } from '../../services/master';
import { DepartmentModel, DesignationListModel, DesignationModel } from '../../models/Department.model';
import { EmployeeService } from '../../services/employee-service';
import { IEmployeeListModel, searchEmployeeModel } from '../../models/Employee.Model';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-advanced-search',
  imports: [FormsModule,RouterLink],
  templateUrl: './advanced-search.html',
  styleUrl: './advanced-search.css',
})
export class AdvancedSearch implements OnInit{
masterService = inject(Master)
employeeService = inject(EmployeeService)
deptList=  signal<DepartmentModel[]>([])
  designationList=  signal<DesignationListModel[]>([])
  employeeList = signal<IEmployeeListModel[]>([]);
  //name : string="";
 // role : string="";
 
  newDesignatonObj: DesignationModel = new DesignationModel();
searchEmplData: searchEmployeeModel = new searchEmployeeModel();

  ngOnInit(): void {
    this.getAllDepartments();
    this.getAllDesignations();
    
   
  }

getAllDepartments(){

    this.masterService.getAllDept().subscribe({
      next:(result:any)=>{
        this.deptList.set(result);

      }
    })
  }

   getAllDesignations() {
    this.masterService.getAllDesignations().subscribe({
      next: (result: any) => {
        debugger
        this.designationList.set(result);
      }

    })

}

onSearch() {
    debugger
    this.employeeService.searchEmployee(this.searchEmplData.name,  this.searchEmplData.departmentId,this.searchEmplData.designationId, this.searchEmplData.role).subscribe({
      next: (result: any) => {
        debugger
        //alert('Department added successfully')
      // this.getAllEmp(result.data);
      this.employeeList.set(result.data);
      },
      error: (error) => {
        debugger
      }
    })
  }

  // getAllEmp(searchedData : IEmployeeListModel[]){
   // debugger
  //  this.employeeService.getAllEmployeesSearch(searchedData).subscribe({
  //    next:(result:IEmployeeListModel[])=> {
  //      this.employeeList.set(result);
  //    }
  //  })

  //}

   onDeleteEmployee(id:number) {
    debugger
    const isDelete = confirm("Are you sure want to delete");
    if(isDelete)
    {this.employeeService.deleteEmployee(id).subscribe({
      next: (result: any) => {
        debugger
        alert('Employee deleted successfully')
       // this.getAllEmp();
      },
      error: (error) => {
        debugger
      }
    })
  }
    
  }
}
